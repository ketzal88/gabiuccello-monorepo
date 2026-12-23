/* Herramientas gratis: utilidades compartidas + bloque "Hacelo con IA". */
(function () {
  "use strict";

  // Textos de la UI. En las páginas con <html lang="en"> salen en inglés; el resto queda igual que antes.
  var EN = /^en\b/i.test(document.documentElement.lang || "");
  var T = EN ? {
    copiado: "Copied!",
    noCopiado: "Couldn't copy",
    promptListo: "Done, the prompt is on your clipboard. Paste it into Claude or ChatGPT and fill in the parts [IN BRACKETS].",
    promptManual: "Select the prompt text and copy it by hand.",
    enviando: "Sending...",
    errorMail: "I couldn't save your email. Check it and try again in a bit.",
    sinConexion: "No connection. Try again in a bit."
  } : {
    copiado: "¡Copiado!",
    noCopiado: "No se pudo copiar",
    promptListo: "Listo, el prompt está en tu portapapeles. Pegalo en Claude o en ChatGPT y completá lo que está [ENTRE CORCHETES].",
    promptManual: "Seleccioná el texto del prompt y copialo a mano.",
    enviando: "Enviando...",
    errorMail: "No pude guardar tu mail. Revisalo y probá de nuevo en un rato.",
    sinConexion: "No hay conexión. Probá de nuevo en un rato."
  };

  function copiarFallback(texto) {
    var ta = document.createElement("textarea");
    ta.value = texto;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  // Devuelve una promesa con true si se pudo copiar.
  function copiar(texto, btn) {
    var p = navigator.clipboard && window.isSecureContext
      ? navigator.clipboard.writeText(texto).then(function () { return true; }, function () { return copiarFallback(texto); })
      : Promise.resolve(copiarFallback(texto));
    return p.then(function (ok) {
      if (btn) {
        var antes = btn.dataset.txt || btn.textContent;
        btn.dataset.txt = antes;
        btn.textContent = ok ? T.copiado : T.noCopiado;
        setTimeout(function () { btn.textContent = antes; }, 1800);
      }
      return ok;
    });
  }

  // Dibuja un QR en el canvas. Devuelve false si el texto no entra en un QR.
  function qr(canvas, texto, o) {
    o = o || {};
    var ctx = canvas.getContext("2d");
    if (!texto || typeof window.qrcode !== "function") {
      canvas.width = canvas.height = 0;
      return false;
    }
    var bytes = new TextEncoder().encode(texto), s = "";
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    var q;
    try {
      q = window.qrcode(0, "M");
      q.addData(s, "Byte");
      q.make();
    } catch (e) {
      canvas.width = canvas.height = 0;
      return false;
    }
    var n = q.getModuleCount(), total = n + 8; // 4 módulos de margen por lado
    var celda = Math.max(1, Math.floor((o.size || 512) / total));
    canvas.width = canvas.height = celda * total;
    ctx.fillStyle = o.bg || "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = o.fg || "#000000";
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (q.isDark(r, c)) ctx.fillRect((c + 4) * celda, (r + 4) * celda, celda, celda);
      }
    }
    return true;
  }

  function descargar(canvas, nombre) {
    var a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = nombre || "qr.png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  // Bloque "Hacelo con IA": el prompt completo se libera dejando el mail.
  function iniciarIA(caja) {
    var prompt = caja.querySelector(".prompt");
    var pre = caja.querySelector(".prompt pre");
    var btn = caja.querySelector("[data-copiar-prompt]");
    var form = caja.querySelector(".suscribir");
    var estado = caja.querySelector(".estado");
    var herramienta = caja.getAttribute("data-herramienta");
    var liberado = function () { try { return localStorage.getItem("gu_mail") === "1"; } catch (e) { return false; } };

    function abrirYCopiar() {
      prompt.classList.add("abierto");
      form.hidden = true;
      copiar(pre.textContent, btn).then(function (ok) {
        estado.textContent = ok ? T.promptListo : T.promptManual;
      });
    }

    if (liberado()) prompt.classList.add("abierto");

    btn.addEventListener("click", function () {
      if (liberado()) return abrirYCopiar();
      form.hidden = false;
      form.querySelector("input[type=email]").focus();
    });

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var email = form.querySelector("input[type=email]").value.trim();
      var website = form.querySelector("input[name=website]").value;
      var enviar = form.querySelector("button[type=submit]");
      enviar.disabled = true;
      estado.textContent = T.enviando;
      fetch("/api/suscribir", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, website: website, herramienta: herramienta })
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.ok; }); })
        .then(function (ok) {
          enviar.disabled = false;
          if (!ok) { estado.textContent = T.errorMail; return; }
          try { localStorage.setItem("gu_mail", "1"); } catch (e) { /* sin storage: igual se muestra */ }
          abrirYCopiar();
        }, function () {
          enviar.disabled = false;
          estado.textContent = T.sinConexion;
        });
    });
  }

  window.GU = { copiar: copiar, qr: qr, descargar: descargar, en: EN };
  document.querySelectorAll(".ia[data-herramienta]").forEach(iniciarIA);
})();

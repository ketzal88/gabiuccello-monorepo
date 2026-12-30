/* Herramientas gratis y agentes: utilidades compartidas, mail de la primera vez y bloque "Hacelo con IA". */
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
    sinConexion: "No connection. Try again in a bit.",
    accesoTitulo: "Leave your email to use this",
    accesoTexto: "I only ask once. After that, every tool stays open in this browser, for free.",
    accesoMail: "Your email",
    accesoEntrar: "Continue",
    accesoLista: "I'll add you to my email list. Unsubscribe whenever you want.",
    accesoInvalido: "That email doesn't look right. Check it and try again.",
    cerrar: "Close"
  } : {
    copiado: "¡Copiado!",
    noCopiado: "No se pudo copiar",
    promptListo: "Listo, el prompt está en tu portapapeles. Pegalo en Claude o en ChatGPT y completá lo que está [ENTRE CORCHETES].",
    promptManual: "Seleccioná el texto del prompt y copialo a mano.",
    enviando: "Enviando...",
    errorMail: "No pude guardar tu mail. Revisalo y probá de nuevo en un rato.",
    sinConexion: "No hay conexión. Probá de nuevo en un rato.",
    accesoTitulo: "Dejame tu mail para usarlo",
    accesoTexto: "Te lo pido una sola vez. Después te quedan abiertos los agentes y todas las herramientas en este navegador, gratis.",
    accesoMail: "Tu mail",
    accesoEntrar: "Continuar",
    accesoLista: "Te sumo a mi lista de correo. Te das de baja cuando quieras.",
    accesoInvalido: "Ese mail no parece válido. Revisalo y probá de nuevo.",
    cerrar: "Cerrar"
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

  // Acceso: el mail se pide una sola vez por navegador y abre todo el sitio (clave gu_mail).
  var pase = false; // vale hasta recargar: sin localStorage o con el servicio de correo caído
  function liberado() {
    if (pase) return true;
    try { return localStorage.getItem("gu_mail") === "1"; } catch (e) { return false; }
  }
  function liberar(guardar) {
    pase = true;
    if (guardar) { try { localStorage.setItem("gu_mail", "1"); } catch (e) { /* queda el pase de esta visita */ } }
    document.dispatchEvent(new Event("gu:acceso"));
  }

  var dialogo = null, alEntrar = null;
  function armarDialogo() {
    var d = document.createElement("dialog");
    d.className = "acceso";
    d.setAttribute("aria-labelledby", "acceso-t");
    d.innerHTML = '<button class="cerrar" type="button">×</button><h2 id="acceso-t"></h2><p class="texto"></p>' +
      '<form class="suscribir" novalidate><div class="linea"><input type="email" required maxlength="320" autocomplete="email"><button class="btn" type="submit"></button></div>' +
      '<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="consent"></p></form>' +
      '<p class="estado" role="status" aria-live="polite"></p>';
    var q = function (s) { return d.querySelector(s); };
    var mail = q("input[type=email]"), enviar = q("[type=submit]"), estado = q(".estado");
    q("h2").textContent = T.accesoTitulo;
    q(".texto").textContent = T.accesoTexto;
    q(".consent").textContent = T.accesoLista;
    q(".cerrar").setAttribute("aria-label", T.cerrar);
    enviar.textContent = T.accesoEntrar;
    mail.placeholder = EN ? "you@email.com" : "tu@mail.com";
    mail.setAttribute("aria-label", T.accesoMail);

    function entrar(guardar) {
      var seguir = alEntrar;
      liberar(guardar);
      d.close();
      if (seguir) seguir();
    }
    q(".cerrar").addEventListener("click", function () { d.close(); });
    d.addEventListener("click", function (ev) { if (ev.target === d) d.close(); });
    d.addEventListener("close", function () { alEntrar = null; estado.textContent = ""; });
    q("form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!mail.value.trim() || !mail.checkValidity()) { estado.textContent = T.accesoInvalido; mail.focus(); return; }
      enviar.disabled = true;
      estado.textContent = T.enviando;
      fetch("/api/suscribir", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: mail.value.trim(), website: q(".hp").value, herramienta: d.dataset.origen })
      }).then(function (r) { return r.status; }, function () { return 0; }).then(function (status) {
        enviar.disabled = false;
        if (status === 400) { estado.textContent = T.accesoInvalido; mail.focus(); return; }
        // Si falla el servicio, la persona entra igual y se le vuelve a pedir en la próxima visita.
        if (status === 200 && window.guEvento) window.guEvento("generate_lead", { origen: d.dataset.origen });
        entrar(status === 200);
      });
    });
    document.body.appendChild(d);
    return d;
  }

  // Corre seguir() ya mismo si el mail está dejado; si no, lo pide y sigue después.
  function acceso(origen, seguir) {
    if (liberado()) return seguir();
    dialogo = dialogo || armarDialogo();
    if (typeof dialogo.showModal !== "function") { pase = true; return seguir(); }
    if (dialogo.open) return;
    alEntrar = seguir;
    dialogo.dataset.origen = origen;
    dialogo.showModal();
    dialogo.querySelector("input[type=email]").focus();
  }

  // En las herramientas el mail se pide en el primer uso: click, toque o tecla dentro del panel.
  function iniciarTool(tool) {
    var ia = document.querySelector(".ia[data-herramienta]");
    var origen = ia ? ia.getAttribute("data-herramienta") : "herramientas";
    function frenar(ev) {
      if (liberado()) return;
      if (ev.type === "keydown" && (ev.ctrlKey || ev.metaKey || ev.altKey || /^(Tab|Shift|Control|Alt|Meta|Escape|CapsLock|F\d+)$/.test(ev.key))) return;
      var el = ev.target.closest("button, input, select, textarea");
      if (!el) return;
      ev.preventDefault();
      ev.stopPropagation();
      acceso(origen, function () {
        el.focus();
        if (el.matches("button, input[type=checkbox], input[type=radio]")) el.click();
      });
    }
    ["mousedown", "click", "keydown", "beforeinput"].forEach(function (t) { tool.addEventListener(t, frenar, true); });
  }

  // Bloque "Hacelo con IA": el prompt completo se libera dejando el mail.
  function iniciarIA(caja) {
    var prompt = caja.querySelector(".prompt");
    var pre = caja.querySelector(".prompt pre");
    var btn = caja.querySelector("[data-copiar-prompt]");
    var form = caja.querySelector(".suscribir");
    var estado = caja.querySelector(".estado");
    var herramienta = caja.getAttribute("data-herramienta");

    function abrirYCopiar() {
      prompt.classList.add("abierto");
      form.hidden = true;
      copiar(pre.textContent, btn).then(function (ok) {
        estado.textContent = ok ? T.promptListo : T.promptManual;
      });
    }

    if (liberado()) prompt.classList.add("abierto");
    document.addEventListener("gu:acceso", function () { prompt.classList.add("abierto"); form.hidden = true; });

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
          if (window.guEvento) window.guEvento("generate_lead", { origen: herramienta });
          liberar(true);
          abrirYCopiar();
        }, function () {
          enviar.disabled = false;
          estado.textContent = T.sinConexion;
        });
    });
  }

  window.GU = { copiar: copiar, qr: qr, descargar: descargar, en: EN, acceso: acceso, liberado: liberado, liberar: liberar };
  document.querySelectorAll(".tool").forEach(iniciarTool);
  document.querySelectorAll(".ia[data-herramienta]").forEach(iniciarIA);
})();

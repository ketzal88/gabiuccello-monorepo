/* Copiar cada agente y alta optativa en la lista. Usa GU.copiar de herramientas.js. */
(function () {
  "use strict";
  document.querySelectorAll("[data-copiar]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var pre = document.getElementById(btn.getAttribute("data-copiar"));
      window.GU.copiar(pre.textContent, btn).then(function (ok) {
        // Si el navegador no deja copiar, se abren las instrucciones para hacerlo a mano.
        if (!ok) pre.closest("details").open = true;
      });
    });
  });

  var form = document.getElementById("f-mail");
  var estado = document.getElementById("e-mail");
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var enviar = form.querySelector("button");
    enviar.disabled = true;
    estado.textContent = "Enviando...";
    fetch("/api/suscribir", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.querySelector("input[type=email]").value.trim(), website: form.website.value, herramienta: "agentes" })
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.ok; }); })
      .then(function (ok) {
        enviar.disabled = false;
        if (ok) form.hidden = true;
        estado.textContent = ok ? "Listo, quedaste en la lista." : "No pude guardar tu mail. Revisalo y probá de nuevo en un rato.";
      }, function () {
        enviar.disabled = false;
        estado.textContent = "No hay conexión. Probá de nuevo en un rato.";
      });
  });
})();

/* Descarga del PDF dejando el mail. Comparte la clave gu_mail con /agentes/ y /herramientas/. */
(function () {
  "use strict";
  var caja = document.querySelector("[data-regalo]");
  var form = caja.querySelector("form"), mail = form.querySelector("[type=email]"), enviar = form.querySelector("[type=submit]");
  var bajar = caja.querySelector(".bajar"), estado = caja.querySelector(".estado");
  var origen = caja.getAttribute("data-regalo");

  function mostrar(texto) {
    form.hidden = true;
    bajar.hidden = false;
    estado.textContent = texto;
  }
  if (window.GU.liberado()) mostrar("Ya me habías dejado tu mail, así que lo podés abrir directo.");

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (!mail.value.trim() || !mail.checkValidity()) { estado.textContent = "Ese mail no parece válido. Revisalo y probá de nuevo."; mail.focus(); return; }
    enviar.disabled = true;
    estado.textContent = "Enviando...";
    fetch("/api/suscribir", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: mail.value.trim(), website: form.website.value, herramienta: origen })
    }).then(function (r) { return r.status; }, function () { return 0; }).then(function (status) {
      enviar.disabled = false;
      if (status === 400) { estado.textContent = "Ese mail no parece válido. Revisalo y probá de nuevo."; mail.focus(); return; }
      // Si falla el alta, la persona se lleva el PDF igual y se le vuelve a pedir el mail en otra visita.
      if (status === 200 && window.guEvento) window.guEvento("generate_lead", { origen: origen });
      window.GU.liberar(status === 200);
      mostrar("Listo. Si el PDF no se abrió solo, tocá el botón.");
      location.href = caja.getAttribute("data-pdf");
    });
  });
})();

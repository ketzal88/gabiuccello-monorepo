/* Copiar o abrir un agente pide el mail la primera vez. Usa GU.acceso y GU.copiar de herramientas.js. */
(function () {
  "use strict";
  document.querySelectorAll("[data-copiar]").forEach(function (btn) {
    var pre = document.getElementById(btn.getAttribute("data-copiar"));
    var detalle = pre.closest("details");

    btn.addEventListener("click", function () {
      window.GU.acceso("agentes", function () {
        window.GU.copiar(pre.textContent, btn).then(function (ok) {
          // Si el navegador no deja copiar, se abren las instrucciones para hacerlo a mano.
          if (!ok) detalle.open = true;
        });
      });
    });

    detalle.querySelector("summary").addEventListener("click", function (ev) {
      if (window.GU.liberado()) return;
      ev.preventDefault();
      window.GU.acceso("agentes", function () { detalle.open = true; });
    });
    // El buscador del navegador también puede abrir un details.
    detalle.addEventListener("toggle", function () {
      if (detalle.open && !window.GU.liberado()) detalle.open = false;
    });
  });
})();

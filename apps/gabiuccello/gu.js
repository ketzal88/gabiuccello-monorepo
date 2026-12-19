// Comportamiento compartido: nav, menú móvil, titular palabra por palabra, aparición al scroll y foco de las tarjetas.
(() => {
  const nav = document.getElementById("navbar");
  const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = document.querySelector(".burger");
  if (burger) {
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open);
    });
    nav.querySelectorAll(".links a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
  }

  // Titular: cada palabra entra con desenfoque; el resaltado se pinta al final.
  const h1 = document.querySelector(".hero h1");
  if (h1) {
    let i = 0;
    const split = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const s = document.createElement("span");
            s.className = "w";
            s.style.animationDelay = (i++ * 0.06) + "s";
            s.textContent = part;
            frag.appendChild(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) split(n);
      });
    };
    split(h1);
    const hl = h1.querySelector(".hl");
    if (hl) setTimeout(() => hl.classList.add("on"), 300 + i * 60);
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".rv").forEach(el => io.observe(el));

  document.querySelectorAll(".spot").forEach(el => {
    el.addEventListener("pointermove", ev => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", ev.clientX - r.left + "px");
      el.style.setProperty("--y", ev.clientY - r.top + "px");
    });
  });
})();

// Marquee: lista x2 dentro de la tira y una segunda tira igual, para que el loop no tenga corte.
document.querySelectorAll(".marquee").forEach(m => { const t = m.querySelector(".track"); t.innerHTML += t.innerHTML; m.appendChild(t.cloneNode(true)); });

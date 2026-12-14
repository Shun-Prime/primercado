"use strict";
(() => {
  const root = document.querySelector("#sponsor-carousel");
  if (!root) return;
  const slides = [...root.querySelectorAll(".sponsor-slide")], dots = [...root.querySelectorAll("[data-slide]")], pause = root.querySelector("#sponsor-pause");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let index = 0, paused = motion.matches, hover = false, focused = false;
  function show(n) {
    index = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.hidden = i !== index);
    dots.forEach((d, i) => d.setAttribute("aria-pressed", String(i === index)));
  }
  function label() {
    pause.textContent = paused ? "Play" : "Pause";
    pause.setAttribute("aria-label", paused ? "Play sponsored pictures" : "Pause sponsored pictures");
  }
  root.querySelector("#sponsor-prev").onclick = () => {
    paused = true;
    label();
    show(index - 1);
  };
  root.querySelector("#sponsor-next").onclick = () => {
    paused = true;
    label();
    show(index + 1);
  };
  dots.forEach((d, i) => d.onclick = () => {
    paused = true;
    label();
    show(i);
  });
  pause.onclick = () => {
    paused = !paused;
    label();
  };
  root.addEventListener("mouseenter", () => hover = true);
  root.addEventListener("mouseleave", () => hover = false);
  root.addEventListener("focusin", () => focused = true);
  root.addEventListener("focusout", (e) => focused = root.contains(e.relatedTarget));
  root.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      paused = true;
      label();
      show(index + (e.key === "ArrowRight" ? 1 : -1));
    }
  });
  motion.addEventListener("change", (e) => {
    if (e.matches) {
      paused = true;
      label();
    }
  });
  setInterval(() => {
    if (!paused && !hover && !focused && !document.hidden && !root.closest("[hidden]")) show(index + 1);
  }, 6e3);
  label();
})();

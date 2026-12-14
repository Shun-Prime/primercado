"use strict";
function isRental(p) {
  return p.category === "Houses for rent";
}
function isProperty(p) {
  return isRental(p) || p.category === "Real estate";
}
function rentalPictures(p) {
  return p.photos?.length ? p.photos.slice(0, 4) : [{ src: p.upload || p.photo || demoPhotos[p.image]?.src || "./property-apartment.jpg", alt: p.name }];
}
function rentalGallery(p, extra = "") {
  const photos = rentalPictures(p);
  return `<div class="rental-gallery ${extra}" data-rental-gallery="${p.id}" data-index="0" role="group" aria-roledescription="carousel" aria-label="${esc(p.name)} photos" tabindex="0"><div class="rental-frame"><button class="rental-open" data-product="${p.id}" aria-label="Open ${esc(p.name)} details"><img src="${esc(photos[0].src)}" alt="${esc(photos[0].alt || p.name)}" width="900" height="600" loading="lazy" decoding="async" draggable="false"></button>${photos.length > 1 ? '<button class="rental-arrow prev" data-gallery-step="-1" aria-label="Previous property photo">‹</button><button class="rental-arrow next" data-gallery-step="1" aria-label="Next property photo">›</button>' : ""}<span class="rental-count" aria-live="polite">1 / ${photos.length}</span>${p.galleryDemo ? '<span class="rental-demo">Illustrative gallery</span>' : ""}</div><div class="rental-dots">${photos.map((photo, i) => `<button data-gallery-index="${i}" aria-label="Show property photo ${i + 1}" aria-pressed="${i === 0}"><span></span></button>`).join("")}</div></div>`;
}
function moveRentalGallery(root, value, absolute = false) {
  const p = products.find((p2) => p2.id === Number(root.dataset.rentalGallery));
  if (!p) return;
  const photos = rentalPictures(p);
  const index = ((absolute ? value : Number(root.dataset.index) + value) % photos.length + photos.length) % photos.length;
  root.dataset.index = String(index);
  const img = root.querySelector("img");
  img.src = photos[index].src;
  img.alt = photos[index].alt || `${p.name} · Photo ${index + 1}`;
  root.querySelector(".rental-count").textContent = `${index + 1} / ${photos.length}`;
  root.querySelectorAll("[data-gallery-index]").forEach((b, i) => b.setAttribute("aria-pressed", String(i === index)));
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-gallery-step],[data-gallery-index]");
  if (!b) return;
  const root = b.closest("[data-rental-gallery]");
  if (root) moveRentalGallery(root, Number(b.dataset.galleryIndex ?? b.dataset.galleryStep), b.dataset.galleryIndex !== void 0);
});
document.addEventListener("keydown", (e) => {
  const root = e.target.closest("[data-rental-gallery]");
  if (!root || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
  e.preventDefault();
  moveRentalGallery(root, e.key === "ArrowRight" ? 1 : -1);
});
let rentalTouch = null;
document.addEventListener("touchstart", (e) => {
  const root = e.target.closest("[data-rental-gallery]");
  rentalTouch = root && e.touches.length === 1 ? { root, x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
}, { passive: true });
document.addEventListener("touchend", (e) => {
  if (!rentalTouch || !e.changedTouches.length) return;
  const { root, x, y } = rentalTouch;
  rentalTouch = null;
  const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    moveRentalGallery(root, dx < 0 ? 1 : -1);
    root.dataset.swipedAt = String(Date.now());
  }
}, { passive: true });
document.addEventListener("touchcancel", () => rentalTouch = null, { passive: true });
document.addEventListener("click", (e) => {
  const root = e.target.closest("[data-rental-gallery]");
  if (root && Date.now() - Number(root.dataset.swipedAt || 0) < 450) {
    e.preventDefault();
    e.stopImmediatePropagation();
  }
}, true);

const photoSelector = ".listing-media img,.rental-open img,.sponsor-slide img";
function photoState(img) {
  if (img.matches(photoSelector)) img.classList.toggle("photo-ready", img.complete && img.naturalWidth > 0);
}
document.addEventListener("load", (e) => {
  if (e.target instanceof HTMLImageElement) photoState(e.target);
}, true);
document.addEventListener("error", (e) => {
  if (e.target instanceof HTMLImageElement) photoState(e.target);
}, true);
new MutationObserver((records) => {
  for (const record of records) {
    if (record.type === "attributes") {
      record.target.classList.remove("photo-ready");
      photoState(record.target);
    } else for (const node of record.addedNodes) if (node.nodeType === 1) {
      if (node.matches(photoSelector)) photoState(node);
      node.querySelectorAll(photoSelector).forEach(photoState);
    }
  }
}).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
document.querySelectorAll(photoSelector).forEach(photoState);

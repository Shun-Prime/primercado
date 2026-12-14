"use strict";
const $ = (s) => document.querySelector(s);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const money = (n, currency = "NGN") => new Intl.NumberFormat("en", { style: "currency", currency, currencyDisplay: "code", maximumFractionDigits: 0 }).format(n);
const areas = nigeriaLocations;
let vendors = demoVendors.map((v) => ({ ...v }));
let products = demoProducts.map((p) => ({ ...p }));
let shop = { id: 99, country: "NG", name: "Your shop", state: "Lagos", area: "Ikeja", description: "", phone: "" };
let mode = "products", category = "All", panel = "products", filter = { query: "", country: "NG", state: "", area: "", propertyType: "", foodType: "" }, nextId = 100;
let categoryNames = ["All", "Cars", "Houses for rent", "Real estate", "Electronics", "Fashion", "Home & living", "Beauty", "Food"];
const chatIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 11.5a9 9 0 0 1-13.5 7.8L3 21l1.6-4.8A9 9 0 1 1 21 11.5Z"/><path d="M8 7c0 5 4 8 8 8l1-2-3-1-1 1-3-3 1-1-1-3Z"/></svg>';
function vendorOf(p) {
  return p.vendor === shop.id ? shop : vendors.find((v) => v.id === p.vendor);
}
function imageMarkup(p, extra = "") {
  if (isRental(p)) return rentalGallery(p, extra);
  const src = p.upload || p.photo || demoPhotos[p.image]?.src;
  const badge = p.featured ? '<span class="sponsored">Featured</span>' : "";
  return src ? `<div class="listing-media ${extra}"><img class="product-image image-upload" src="${esc(src)}" alt="${esc(p.photoAlt || p.name)}" loading="lazy" decoding="async" width="640" height="480">${badge}</div>` : `<div class="product-image image-${esc(p.image)} ${extra}" role="img" aria-label="${esc(p.name)}">${badge}</div>`;
}
function priceMarkup(p) {
  return money(p.price, p.currency) + (p.priceUnit ? `<span class="price-unit"> / ${esc(p.priceUnit)}</span>` : "");
}
function detailsMarkup(p) {
  return p.details?.length ? `<dl class="listing-details">${p.details.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("")}</dl>` : "";
}
function contactLabel(p) {
  return p.category === "Food" && p.foodType === "cooked" ? "Ask about this meal" : isProperty(p) ? p.listingType === "rent" ? "Contact landlord / agent" : "Arrange a viewing" : p.category === "Cars" ? "Ask about this car" : "Chat with seller";
}
function listingLocation(p) {
  return p.location || vendorOf(p);
}
function locationLabel(v) {
  return [v.area, v.state, countryName(v.country || "NG")].filter(Boolean).join(", ");
}
function countryOptions(selected, world = false) {
  return (world ? '<option value="">Worldwide</option>' : "") + countries.map((c) => `<option value="${c.code}" ${c.code === selected ? "selected" : ""}>${esc(c.name)}</option>`).join("");
}
function matchesQuery(p) {
  const v = vendorOf(p);
  return !filter.query || [p.name, p.category, p.description, v.name, locationLabel(listingLocation(p)), ...(p.details || []).flat()].join(" ").toLowerCase().includes(filter.query);
}
function rating(v) {
  return v.reviews ? `<p class="rating"><span class="star">★</span> <strong>${v.rating.toFixed(1)}</strong><span>(${v.reviews} sample reviews)</span></p>` : '<p class="rating"><span>No reviews yet</span></p>';
}
function toast(s) {
  $("#toast").textContent = s;
  $("#toast").hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => $("#toast").hidden = true, 3800);
}
function openModal(title, html) {
  $("#modal-title").textContent = title;
  $("#modal-body").innerHTML = html;
  if (!$("#modal").open) $("#modal").showModal();
}
$("#close-modal").onclick = () => $("#modal").close();
$("#modal").addEventListener("click", (e) => {
  if (e.target === $("#modal")) {
    const r = $("#modal").getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) $("#modal").close();
  }
});
function setMode(m) {
  mode = m;
  $("#products-tab").setAttribute("aria-selected", m === "products");
  $("#vendors-tab").setAttribute("aria-selected", m === "vendors");
  $("#query").placeholder = m === "products" ? "What are you looking for?" : "Search for a vendor’s name";
  $("#query-label").textContent = m === "products" ? "Product name" : "Vendor name";
  $("#sort").querySelector('[value="price-low"]').disabled = m === "vendors";
  if (m === "vendors" && $("#sort").value === "price-low") $("#sort").value = "recommended";
  render();
}
$("#products-tab").onclick = () => setMode("products");
$("#vendors-tab").onclick = () => setMode("vendors");
function showMarket() {
  $("#market").hidden = false;
  if ($("#dashboard")) $("#dashboard").hidden = true;
  $("#explore-nav").classList.add("active");
}
function knownLocations(country) {
  return [...vendors, shop, ...products.map(listingLocation)].filter((v) => (v.country || "NG") === country);
}
function updateAreas(stateSelect, areaSelect, value = "", country = $("#country").value) {
  const locations = country === "NG" ? areas[stateSelect.value] || [] : [...new Set(knownLocations(country).filter((v) => v.state === stateSelect.value).map((v) => v.area))].sort();
  areaSelect.disabled = !stateSelect.value;
  areaSelect.innerHTML = '<option value="">' + (stateSelect.value ? "All cities / local areas" : "Choose a region first") + "</option>" + locations.map((a) => "<option " + (a === value ? "selected" : "") + ">" + esc(a) + "</option>").join("");
  areaSelect.value = value;
}
function updateRegions() {
  const country = $("#country").value;
  const regions = country === "NG" ? Object.keys(areas) : [...new Set(knownLocations(country).map((v) => v.state).filter(Boolean))].sort();
  $("#state").innerHTML = '<option value="">' + (country === "NG" ? "All states & FCT" : regions.length ? "All states / regions" : "No listed regions yet") + "</option>" + regions.map((a) => "<option>" + esc(a) + "</option>").join("");
  $("#state").value = "";
  $("#state").disabled = !country || !regions.length;
  updateAreas($("#state"), $("#lga"));
}
function applyFilters() {
  filter = { query: $("#query").value.trim().toLowerCase(), country: $("#country").value, state: $("#state").value, area: $("#lga").value, propertyType: $("#property-type").value, foodType: $("#food-type").value };
  render();
}
$("#country").innerHTML = countryOptions("NG", true);
$("#country").value = "NG";
updateRegions();
$("#country").onchange = () => {
  updateRegions();
  applyFilters();
};
$("#state").onchange = () => {
  updateAreas($("#state"), $("#lga"));
  applyFilters();
};
$("#lga").onchange = applyFilters;
$("#property-type").onchange = () => {
  if ($("#property-type").value) {
    category = $("#property-type").value === "rent" ? "Houses for rent" : "Real estate";
    $("#food-type").value = "";
  }
  applyFilters();
};
$("#food-type").onchange = () => {
  if ($("#food-type").value) {
    category = "Food";
    $("#property-type").value = "";
  }
  applyFilters();
};
$("#search-form").onsubmit = (e) => {
  e.preventDefault();
  applyFilters();
};
$("#sort").onchange = render;
$("#clear-filters").onclick = () => {
  category = "All";
  $("#food-type").value = "";
  $("#query").value = "";
  $("#country").value = "";
  $("#property-type").value = "";
  updateRegions();
  $("#sort").value = "recommended";
  applyFilters();
};
function renderCategories() {
  $("#food-filter").hidden = category !== "Food";
  $(".categories").innerHTML = categoryNames.map((c) => `<button class="category ${category === c ? "active" : ""}" aria-pressed="${category === c}" data-category="${esc(c)}">${esc(c)} <span>${products.filter((p) => (c === "All" || p.category === c) && matchesLocation(listingLocation(p))).length}</span></button>`).join("");
}
$(".categories").onclick = (e) => {
  const b = e.target.closest("[data-category]");
  if (b) {
    category = b.dataset.category;
    if (category === "Houses for rent") {
      $("#property-type").value = "rent";
      filter.propertyType = "rent";
    } else if (category === "Real estate") {
      $("#property-type").value = "sale";
      filter.propertyType = "sale";
    }
    if (category !== "Food") {
      $("#food-type").value = "";
      filter.foodType = "";
    }
    if (!["Real estate", "Houses for rent"].includes(category)) {
      $("#property-type").value = "";
      filter.propertyType = "";
    }
    renderCategories();
    render();
  }
};
function matchesLocation(v) {
  return (!filter.country || (v.country || "NG") === filter.country) && (!filter.state || v.state === filter.state) && (!filter.area || v.area === filter.area);
}
function card(p) {
  const place = listingLocation(p);
  return `<article class="product-card">${isRental(p) ? imageMarkup(p) : `<button class="product-image-button" data-product="${p.id}" aria-label="View ${esc(p.name)}">${imageMarkup(p)}</button>`}<div class="card-body"><a class="product-title" href="./?view=/listing/${p.id}">${esc(p.name)}</a><p class="price">${priceMarkup(p)}</p><p class="location">${esc([place.area, place.state].filter(Boolean).join(", "))}</p>${!p.stock ? '<p class="stock">Currently unavailable</p>' : ""}<button class="button outline card-details" data-product="${p.id}" aria-label="View details for ${esc(p.name)}">View details</button></div></article>`;
}
function render() {
  renderCategories();
  let found;
  if (mode === "products") {
    found = products.filter((p) => (category === "All" || p.category === category) && matchesQuery(p) && matchesLocation(listingLocation(p)) && (!filter.propertyType || p.listingType === filter.propertyType) && (!filter.foodType || p.foodType === filter.foodType));
    const currencyCount = new Set(found.map((p) => p.currency || "NGN")).size;
    $("#sort").querySelector('[value="price-low"]').disabled = currencyCount > 1;
    if (currencyCount > 1 && $("#sort").value === "price-low") $("#sort").value = "recommended";
    const s = $("#sort").value;
    found.sort((a, b) => s === "price-low" ? a.price - b.price : s === "rating" ? (vendorOf(b).rating || 0) - (vendorOf(a).rating || 0) : Number(!!b.featured) - Number(!!a.featured));
    $("#grid").innerHTML = found.map(card).join("");
  } else {
    found = [...vendors].filter((v) => (!filter.query || v.name.toLowerCase().includes(filter.query)) && matchesLocation(v) && (category === "All" || products.some((p) => p.vendor === v.id && p.category === category && (!filter.propertyType || p.listingType === filter.propertyType) && (!filter.foodType || p.foodType === filter.foodType))));
    if ($("#sort").value === "rating") found.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    $("#grid").innerHTML = found.map((v) => `<article class="vendor-card"><div class="vendor-avatar">${esc(v.name.slice(0, 2).toUpperCase())}</div><h3>${esc(v.name)}</h3><p class="location">⌖ ${esc(locationLabel(v))}</p>${rating(v)}<p class="hint">${products.filter((p) => p.vendor === v.id).length} products</p><a class="button outline" href="./?view=/shop/${v.id}">Visit shop ↗</a></article>`).join("");
  }
  $("#results-title").textContent = mode === "vendors" ? "Meet the independent sellers" : filter.query ? `Results for “${$("#query").value.trim()}”` : category === "All" ? "Fresh finds · " + countryName(filter.country) : category;
  $("#result-count").textContent = `${found.length} ${mode === "products" ? "listings" : "vendors"}${filter.country ? " in " + [filter.area, filter.state, countryName(filter.country)].filter(Boolean).join(", ") : " worldwide"}`;
  if (!found.length) $("#grid").innerHTML = '<div class="empty"><h2>No matches just yet.</h2><p>No listings are available for these filters yet. Try another location or be the first to add a listing.</p><button class="button outline" id="reset-empty">Clear filters</button></div>';
  if ($("#reset-empty")) $("#reset-empty").onclick = () => $("#clear-filters").click();
}
function showProduct(id) {
  const p = products.find((x) => x.id === id);
  if (!p) return;
  const v = vendorOf(p), place = listingLocation(p);
  openModal(p.name, `${imageMarkup(p, "detail-image")}<div class="detail-row"><p class="price">${priceMarkup(p)}</p><span class="pill">${esc(p.condition || (p.stock ? "Available" : "Unavailable"))}</span></div><button class="vendor-link" data-vendor="${v.id}">Listed by ${esc(v.name)} ↗</button><p class="location">⌖ ${esc(locationLabel(place))}</p>${p.galleryDemo ? '<p class="hint">Four illustrative photos for testing the gallery. These do not show an actual available property.</p>' : ""}<p class="hint">${esc(p.category)}</p>${p.summary ? `<p class="listing-summary">${esc(p.summary)}</p>` : ""}${!p.stock ? '<p class="stock">Currently unavailable</p>' : ""}${detailsMarkup(p)}<p class="modal-description">${esc(p.description || "Contact the vendor for available colours, sizes, delivery options and the latest product details.")}</p>${p.vendor < 1e6 ? '<p class="notice">Demo listing · Illustrative photo and sample price. This item is not available for sale or rent.</p>' : ""}${rating(v)}${deliverySummary(p)}${cartButton(p)}<button class="button" data-contact="${p.id}" ${!p.stock ? "disabled" : ""}>${chatIcon} ${contactLabel(p)}</button>`);
}
function socialLinks(v) {
  const links = [["instagram", "Instagram", "https://www.instagram.com/"], ["tiktok", "TikTok", "https://www.tiktok.com/@"]].filter(([key]) => typeof v[key] === "string" && /^[a-zA-Z0-9._]+$/.test(v[key])).map(([key, label, base]) => `<a class="button outline" href="${base + encodeURIComponent(v[key])}" target="_blank" rel="noopener noreferrer">${label} @${esc(v[key])}</a>`);
  return links.length ? `<nav class="social-links" aria-label="Shop social profiles">${links.join("")}</nav>` : "";
}
function showVendor(id) {
  const v = id === shop.id ? shop : vendors.find((v2) => v2.id === id);
  if (!v) return;
  const list = products.filter((p) => p.vendor === id);
  openModal(v.name, `<div class="profile-heading"><div class="vendor-avatar">${esc(v.name.slice(0, 2).toUpperCase())}</div><div><p class="location">⌖ ${esc(locationLabel(v))}</p>${rating(v)}</div></div><p class="modal-description">${esc(v.description || "Welcome to my Primercado shop. Browse my products and contact me directly.")}</p>${socialLinks(v)}${v.month ? `<div class="notice">This month: <strong>★ ${v.month.toFixed(1)}</strong> from ${v.monthCount} reviews <span class="hint">· Sample ratings</span></div>` : ""}<div class="mini-products">${list.map(card).join("")}</div>${!list.length ? "<p>No products published yet. Add your first product from the dashboard.</p>" : ""}`);
}
function contact(id) {
  const p = products.find((x) => x.id === id);
  if (!p) return;
  const v = vendorOf(p);
  if (v.id < 1e6 || !v.phone) {
    openModal("Connect directly with the seller", `<p class="modal-description">You’re interested in <strong>${esc(p.name)}</strong> from <strong>${esc(v.name)}</strong>.</p><div class="notice">${v.id >= 1e6 ? "This seller has not added a contact number yet." : "This is a demonstration listing with an illustrative photo and sample price. No food order, purchase, vehicle inspection or property viewing can be booked yet. Live listings will connect you directly with the seller."}</div><p class="hint">Customers pay the vendor directly. Primercado does not process purchases.</p>`);
    return;
  }
  const phone = v.phone.replace(/\D/g, "");
  window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(`Hi ${v.name}, I found ${p.name} (${money(p.price, p.currency)}) on Primercado. Is it available?`), "_blank", "noopener,noreferrer");
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-product],[data-vendor],[data-contact],[data-delivery]");
  if (!b || b.tagName === "A") return;
  if (b.dataset.delivery) showDelivery(Number(b.dataset.delivery));
  else if (b.dataset.product) showProduct(Number(b.dataset.product));
  else if (b.dataset.vendor) showVendor(Number(b.dataset.vendor));
  else contact(Number(b.dataset.contact));
});
renderCategories();
render();
document.querySelectorAll("[data-browse]").forEach((b) => b.onclick = () => {
  showMarket();
  setMode("products");
  category = b.dataset.browse;
  $("#food-type").value = "";
  filter.foodType = "";
  $("#property-type").value = "";
  filter.propertyType = "";
  render();
  $(".discovery").scrollIntoView({ behavior: "smooth" });
});
window.marketReady = loadMarketplace();

"use strict";
let cartItems = [], marketLoaded = false, guestCartToken = "";
try {
  guestCartToken = localStorage.getItem("primercado-cart-identity") || "";
} catch {
}
async function api(path, options = {}) {
  if (path === "/api/session") return {};
  if (path === "/api/categories") return { categories: categoryNames.slice(1) };
  if (path === "/api/catalogue") return { vendors: [], products: [] };
  if (path !== "/api/cart") throw Error("This feature needs a live account.");
  const key = "primercado-preview-v1";
  let items = [];
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    items = saved.filter((i) => Number.isInteger(i?.product) && Number.isInteger(i.quantity) && i.quantity > 0 && i.quantity <= 99);
  } catch {
  }
  if (options.method === "PUT") {
    const { product, quantity } = JSON.parse(options.body);
    if (!Number.isInteger(quantity) || quantity < 0 || quantity > 99) throw Error("The limit is 99 per item.");
    if (!demoProducts.some((p) => p.id === product && p.stock) && quantity) throw Error("Unavailable item");
    items = items.filter((i) => i.product !== product);
    if (quantity) items.push({ product, quantity });
    localStorage.setItem(key, JSON.stringify(items));
  }
  return { items };
}
async function refreshCatalogue() {
  const [data, categoryData] = await Promise.all([api("/api/catalogue"), api("/api/categories")]);
  categoryNames = ["All", ...categoryData.categories];
  vendors = [...demoVendors, ...data.vendors];
  products = [...demoProducts.map((p) => ({ ...p })), ...data.products];
  render();
  return data;
}
function cartButton(p) {
  return !["Cars", "Real estate", "Houses for rent"].includes(p.category) ? `<button class="button cart-add" data-cart-add="${p.id}" ${!p.stock ? "disabled" : ""}>Add to cart</button>` : "";
}
function updateCartBadge() {
  const count = document.querySelector("#cart-count");
  if (count) count.textContent = cartItems.reduce((sum, item) => sum + item.quantity, 0);
}
async function loadMarketplace() {
  try {
    const [session, , cart] = await Promise.all([api("/api/session"), refreshCatalogue(), api("/api/cart")]);
    window.marketSession = session;
    if (session.admin) document.querySelector("#admin-account-link").hidden = false;
    if (session.vendor) {
      shop = session.vendor;
      const link = document.querySelector("#vendor-account-link");
      link.hidden = false;
    }
    cartItems = cart.items;
    updateCartBadge();
    marketLoaded = true;
    if (new URLSearchParams(location.search).get("view") === "vendors") setMode("vendors");
    const path = (new URLSearchParams(location.search).get("view") || "").split("/");
    if (path[1] === "listing") {
      const id = Number(path[2]);
      if (products.some((p) => p.id === id)) showProduct(id);
      else toast("This listing is no longer available.");
    }
    if (path[1] === "shop") {
      const id = Number(path[2]);
      if (vendors.some((v) => v.id === id)) showVendor(id);
      else toast("This shop is not available.");
    }
    return session;
  } catch (error) {
    toast(error.message);
    throw error;
  }
}
document.addEventListener("click", async (e) => {
  const button = e.target.closest("[data-cart-add]");
  if (!button) return;
  button.disabled = true;
  try {
    await window.marketReady;
    const id = Number(button.dataset.cartAdd), quantity = (cartItems.find((item) => item.product === id)?.quantity || 0) + 1;
    const result = await api("/api/cart", { method: "PUT", body: JSON.stringify({ product: id, quantity }) });
    cartItems = result.items;
    updateCartBadge();
    toast("Added to your cart");
  } catch (error) {
    toast(error.message);
  } finally {
    button.disabled = false;
  }
});
window.addEventListener("focus", () => {
  if (marketLoaded && location.pathname !== "/vendor") refreshCatalogue().catch((error) => toast(error.message));
});

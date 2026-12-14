"use strict";
function renderCart() {
  const root = document.querySelector("#cart-content");
  if (!cartItems.length) {
    root.innerHTML = '<div class="empty"><h2>Your cart is empty.</h2><p>Add products or cooked meals while you browse.</p><a class="button" href="./">Explore the marketplace</a></div>';
    return;
  }
  const totals = {};
  root.innerHTML = cartItems.map((item) => {
    const p = products.find((p2) => p2.id === item.product);
    if (!p) return `<article class="cart-row"><p>This listing is no longer available.</p><button class="text-button" data-cart-remove="${item.product}">Remove</button></article>`;
    const v = vendorOf(p);
    if (p.stock) totals[p.currency || "NGN"] = (totals[p.currency || "NGN"] || 0) + p.price * item.quantity;
    return `<article class="cart-row">${imageMarkup(p)}<div class="cart-info"><a href="./?view=/listing/${p.id}"><strong>${esc(p.name)}</strong></a><p>${priceMarkup(p)} · <a href="./?view=/shop/${v.id}">${esc(v.name)}</a></p>${p.vendor < 1e6 ? '<span class="hint">Sample listing · Not available to buy</span>' : ""}${!p.stock ? '<p class="stock">Currently unavailable</p>' : ""}${deliverySummary(p)}<label>Quantity <input type="number" min="1" max="99" value="${item.quantity}" data-cart-quantity="${p.id}" aria-label="Quantity for ${esc(p.name)}"></label><button class="text-button" data-cart-remove="${p.id}">Remove</button></div><strong>${money(p.price * item.quantity, p.currency)}</strong></article>`;
  }).join("") + `<section class="cart-summary"><h2>Item totals</h2>${Object.entries(totals).map(([currency, total]) => `<p><strong>${money(total, currency)}</strong></p>`).join("")}<p>Delivery charges are not included. Sample listings are for testing. Your cart does not reserve stock or place an order.</p><a class="button" href="./">Continue shopping</a></section>`;
  root.querySelectorAll("[data-cart-remove]").forEach((b) => b.onclick = () => saveCart(b.dataset.cartRemove, 0, b));
  root.querySelectorAll("[data-cart-quantity]").forEach((input) => input.onchange = () => saveCart(input.dataset.cartQuantity, Number(input.value), input));
}
async function saveCart(id, quantity, control) {
  if (!Number.isInteger(quantity) || quantity < 0 || quantity > 99) {
    toast("Choose a quantity between 1 and 99.");
    renderCart();
    return;
  }
  control.disabled = true;
  try {
    const result = await api("/api/cart", { method: "PUT", body: JSON.stringify({ product: Number(id), quantity }) });
    cartItems = result.items;
    updateCartBadge();
    renderCart();
  } catch (error) {
    toast(error.message);
    control.disabled = false;
  }
}
window.marketReady.then(renderCart).catch((error) => {
  document.querySelector("#cart-content").textContent = error.message;
});

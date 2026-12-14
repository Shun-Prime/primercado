"use strict";
function deliveryPolicy(p) {
  return isProperty(p) ? { mode: "none" } : p.delivery || vendorOf(p).delivery || { mode: "unknown" };
}
function zoneLabel(z) {
  return [z.area, z.state, countryName(z.country)].filter(Boolean).join(", ") + (z.scope === "country" ? " · nationwide" : z.scope === "region" ? " · all areas" : "");
}
function deliverySummary(p) {
  const d = deliveryPolicy(p);
  if (d.mode === "none") return "";
  const label = d.mode === "pickup" ? "Pickup only" : d.mode === "zones" ? `Delivery to ${d.zones.length === 1 ? zoneLabel(d.zones[0]) : d.zones.length + " listed areas"}` : "Delivery not specified";
  return `<button class="delivery-link" data-delivery="${p.id}">${esc(label)} <span>Check delivery ↗</span></button>`;
}
function normalizePlace(value) {
  return String(value || "").trim().replace(/\s+/g, " ").toLocaleLowerCase();
}
function deliveryResult(policy, destination) {
  if (policy.mode === "pickup") return { status: "pickup", text: "Pickup only. This listing does not offer delivery." };
  if (policy.mode !== "zones") return { status: "unknown", text: "The seller has not provided delivery coverage yet." };
  if (!destination.country) return { status: "incomplete", text: "Choose your destination country." };
  const zones = policy.zones.filter((z) => z.country === destination.country);
  if (!zones.length) return { status: "outside", text: "Your destination is outside the seller’s listed delivery coverage." };
  if (zones.some((z) => z.scope === "country")) return { status: "covered", text: "Your destination is within the seller’s listed delivery coverage." };
  if (!normalizePlace(destination.state)) return { status: "incomplete", text: "Choose or enter your state / region." };
  const regions = zones.filter((z) => normalizePlace(z.state) === normalizePlace(destination.state));
  if (!regions.length) return { status: "outside", text: "Your destination is outside the seller’s listed delivery coverage." };
  if (regions.some((z) => z.scope === "region")) return { status: "covered", text: "Your destination is within the seller’s listed delivery coverage." };
  if (!normalizePlace(destination.area)) return { status: "incomplete", text: "Choose or enter your city / local area." };
  return regions.some((z) => normalizePlace(z.area) === normalizePlace(destination.area)) ? { status: "covered", text: "Your destination is within the seller’s listed delivery coverage." } : { status: "outside", text: "Your destination is outside the seller’s listed delivery coverage." };
}
function deliveryLocationFields(country, state = "", area = "", prefix = "destination") {
  return country === "NG" ? `<label>State / FCT<select id="${prefix}-state"><option value="">Choose a state</option>${Object.keys(areas).map((s) => `<option ${s === state ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></label><label>City / LGA<select id="${prefix}-area"><option value="">Choose an area</option>${(areas[state] || []).map((a) => `<option ${a === area ? "selected" : ""}>${esc(a)}</option>`).join("")}</select></label>` : `<label>State / region<input id="${prefix}-state" maxlength="80" value="${esc(state)}" placeholder="Enter your region"></label><label>City / local area<input id="${prefix}-area" maxlength="80" value="${esc(area)}" placeholder="Enter your city or area"></label>`;
}
function showDelivery(id) {
  const p = products.find((p2) => p2.id === id);
  if (!p || isProperty(p)) return;
  const d = deliveryPolicy(p);
  openModal("Delivery coverage", `<h3>${esc(p.name)}</h3><p class="hint">Seller: ${esc(vendorOf(p).name)} · Shop location: ${esc(locationLabel(listingLocation(p)))}</p>${d.mode === "zones" ? `<p><strong>Delivers to</strong></p><ul class="delivery-zones">${d.zones.map((z) => `<li>${esc(zoneLabel(z))}</li>`).join("")}</ul><form id="delivery-check" class="form-grid"><label class="full">Your delivery country<select id="destination-country">${countryOptions(filter.country || listingLocation(p).country || "NG")}</select></label><div id="destination-fields" class="field-location"></div><button class="button full" type="submit">Check my area</button></form>` : ""}<p id="delivery-result" class="delivery-result" role="status" aria-live="polite"></p>${d.notes ? `<p class="hint">${esc(d.notes)}</p>` : ""}<p class="hint">${p.vendor < 1e6 ? "Sample delivery coverage for this demo. " : ""}Coverage is supplied by the seller. Delivery fees, timing and exact address access must be confirmed; this is not a delivery booking.</p><button class="button outline" data-contact="${p.id}" ${!p.stock ? "disabled" : ""}>${esc(contactLabel(p))}</button>`);
  const output = $("#delivery-result");
  if (d.mode !== "zones") {
    output.textContent = deliveryResult(d, {}).text;
    return;
  }
  const country = $("#destination-country");
  country.value = filter.country || listingLocation(p).country || "NG";
  const renderFields = () => {
    $("#destination-fields").innerHTML = deliveryLocationFields(country.value);
    output.textContent = "Choose your destination to check delivery before chatting.";
    output.dataset.status = "incomplete";
    $("#destination-state").onchange = () => {
      if (country.value === "NG") {
        $("#destination-area").innerHTML = '<option value="">Choose an area</option>' + (areas[$("#destination-state").value] || []).map((a) => `<option>${esc(a)}</option>`).join("");
      }
      output.textContent = "Destination changed. Check your area again.";
      output.dataset.status = "incomplete";
    };
    $("#destination-area").oninput = () => {
      output.textContent = "Destination changed. Check your area again.";
      output.dataset.status = "incomplete";
    };
  };
  country.onchange = renderFields;
  renderFields();
  $("#delivery-check").onsubmit = (e) => {
    e.preventDefault();
    const result = deliveryResult(d, { country: country.value, state: $("#destination-state").value, area: $("#destination-area").value });
    output.textContent = result.text;
    output.dataset.status = result.status;
  };
}
function deliveryEditorMarkup(policy, inherit = false) {
  const d = policy || { mode: inherit ? "inherit" : "unknown" };
  return `<fieldset class="delivery-editor full"><legend>Delivery coverage</legend><p class="hint">${inherit ? "Use your shop’s delivery settings or set different coverage for this item." : "Tell customers where your shop delivers before they contact you."}</p><label>Delivery option<select id="delivery-mode">${inherit ? '<option value="inherit">Use shop delivery settings</option>' : ""}<option value="unknown">Not specified yet</option><option value="pickup">Pickup only</option><option value="zones">Deliver to selected areas</option></select></label><div id="delivery-zone-editor"><ul id="delivery-draft-zones" class="delivery-zones"></ul><div class="form-grid"><label>Delivery country<select id="zone-country">${countryOptions("NG")}</select></label><label>Coverage<select id="zone-scope"><option value="area">One city / local area</option><option value="region">Whole state / region</option><option value="country">Whole country</option></select></label><div id="zone-fields" class="field-location"></div><button type="button" class="button outline full" id="add-delivery-zone">+ Add this delivery area</button></div><p id="delivery-editor-error" class="field-error" role="status"></p></div><label>Delivery / pickup notes<textarea id="delivery-notes" maxlength="300" placeholder="e.g. Fees depend on distance; pickup by arrangement">${esc(d.notes || "")}</textarea></label></fieldset>`;
}
function bindDeliveryEditor(policy, inherit = false, root = document) {
  const $2 = (selector) => root.querySelector(selector);
  const d = policy || { mode: inherit ? "inherit" : "unknown" };
  let zones = (d.zones || []).map((z) => ({ ...z }));
  const mode = $2("#delivery-mode"), country = $2("#zone-country"), scope = $2("#zone-scope");
  mode.value = d.mode;
  country.value = "NG";
  scope.value = "area";
  function list() {
    const root2 = $2("#delivery-draft-zones");
    root2.innerHTML = zones.map((z, i) => `<li>${esc(zoneLabel(z))} <button type="button" data-remove-zone="${i}" aria-label="Remove ${esc(zoneLabel(z))}">Remove</button></li>`).join("");
    root2.querySelectorAll("[data-remove-zone]").forEach((b) => b.onclick = () => {
      zones.splice(Number(b.dataset.removeZone), 1);
      list();
    });
  }
  function fields() {
    const state = $2("#zone-state")?.value || "", area = $2("#zone-area")?.value || "";
    $2("#zone-fields").innerHTML = deliveryLocationFields(country.value, state, area, "zone");
    const stateField = $2("#zone-state"), areaField = $2("#zone-area");
    stateField.closest("label").hidden = scope.value === "country";
    areaField.closest("label").hidden = scope.value !== "area";
    stateField.onchange = () => {
      if (country.value === "NG") areaField.innerHTML = '<option value="">Choose an area</option>' + (areas[stateField.value] || []).map((a) => `<option>${esc(a)}</option>`).join("");
    };
  }
  country.onchange = () => {
    $2("#zone-fields").innerHTML = "";
    fields();
  };
  scope.onchange = fields;
  mode.onchange = () => {
    $2("#delivery-zone-editor").hidden = mode.value !== "zones";
  };
  mode.onchange();
  fields();
  list();
  $2("#add-delivery-zone").onclick = () => {
    const z = { country: country.value, scope: scope.value, state: scope.value === "country" ? "" : $2("#zone-state").value.trim(), area: scope.value === "area" ? $2("#zone-area").value.trim() : "" };
    if (!z.country || z.scope !== "country" && !z.state || z.scope === "area" && !z.area) {
      $2("#delivery-editor-error").textContent = "Select the country and the region / area covered.";
      return;
    }
    if (!zones.some((x) => JSON.stringify(x) === JSON.stringify(z))) zones.push(z);
    $2("#delivery-editor-error").textContent = "";
    list();
  };
  return () => {
    if (mode.value === "inherit") return void 0;
    if (mode.value === "zones" && !zones.length) throw Error("Add at least one delivery area, or choose pickup only.");
    return { mode: mode.value, zones: mode.value === "zones" ? zones : [], notes: $2("#delivery-notes").value.trim() };
  };
}

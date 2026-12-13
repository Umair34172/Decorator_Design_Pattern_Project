/* ==========================================================
   app.js  -  UI integration
   The UI never calculates prices itself. On every change it
   REBUILDS the decorated coffee object and calls
   getDescription() / getCost() on it.
   ========================================================== */

const IMG = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;
const FALLBACK_IMG = "data:image/svg+xml," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='#d9bf9c'/>" +
  "<text x='200' y='180' font-size='96' text-anchor='middle'>☕</text></svg>");

// Menu data: which class to use + presentation info (prices come from the classes).
const COFFEES = {
  espresso:   { cls: Espresso,   img: IMG("photo-1510591509098-f4fdc6d0ff04"), blurb: "A small, bold shot with a rich golden crema." },
  cappuccino: { cls: Cappuccino, img: IMG("photo-1572442388796-11668a67e53d"), blurb: "Equal parts espresso, steamed milk and airy foam." },
  latte:      { cls: Latte,      img: IMG("photo-1461023058943-07fcbe16d735"), blurb: "Smooth espresso softened with creamy steamed milk." },
  mocha:      { cls: Mocha,      img: IMG("photo-1578314675249-a6910f80cc4e"), blurb: "Espresso, steamed milk and chocolate in one cup." }
};
const TOPPINGS = { milk: ExtraMilk, chocolate: Chocolate, caramel: Caramel, cream: WhippedCream };

const state = { coffee: null, toppings: [] };   // toppings keep the order they were added
const $ = (s) => document.querySelector(s);
const money = (n) => "$" + n.toFixed(2);
const nameOf = (key) => new COFFEES[key].cls().getDescription();
const baseCost = (key) => new COFFEES[key].cls().getCost();

// Decorator pattern in action: wrap the base coffee once per topping.
function buildOrder() {
  if (!state.coffee) return null;
  let order = new COFFEES[state.coffee].cls();
  state.toppings.forEach((key) => { order = new TOPPINGS[key](order); });
  return order;
}

/* ---------- Menu rendering ---------- */
function coffeeCard(key, label) {
  const c = COFFEES[key];
  return `<article class="card">
    <img src="${c.img}" alt="${nameOf(key)}" loading="lazy">
    <div class="card-body">
      <div class="row"><h3>${nameOf(key)}</h3><span class="price">${money(baseCost(key))}</span></div>
      <p>${c.blurb}</p>
      <button class="btn" data-action="select" data-key="${key}">${label}</button>
    </div></article>`;
}
function renderMenus() {
  $("#menu-grid").innerHTML = Object.keys(COFFEES).map((k) => coffeeCard(k, "Select Coffee")).join("");
  $("#featured-grid").innerHTML = ["latte", "mocha", "cappuccino"].map((k) => coffeeCard(k, "Customize")).join("");
}

/* ---------- Customize + summary rendering ---------- */
function render() {
  const order = buildOrder();
  $("#custom-empty").hidden = !!order;
  $("#custom-panel").hidden = !order;
  if (!order) return;

  const c = COFFEES[state.coffee];
  $("#sel-img").src = c.img;
  $("#sel-name").textContent = nameOf(state.coffee);
  $("#sel-base").textContent = "Base price " + money(baseCost(state.coffee));

  $("#topping-grid").innerHTML = Object.entries(TOPPINGS).map(([key, cls]) => {
    const on = state.toppings.includes(key);
    return `<div class="topping ${on ? "on" : ""}">
      <div><strong>${cls.LABEL}</strong><span>+${money(cls.PRICE)}</span></div>
      <button class="btn ${on ? "ghost" : ""}" data-action="toggle" data-key="${key}">${on ? "Remove" : "Add"}</button></div>`;
  }).join("");

  $("#chips").innerHTML = state.toppings.length
    ? state.toppings.map((k) => `<span class="chip">${TOPPINGS[k].LABEL}
        <button data-action="remove" data-key="${k}" aria-label="Remove ${TOPPINGS[k].LABEL}">×</button></span>`).join("")
    : `<span class="muted">No toppings yet. Add some above.</span>`;

  // Values below come straight from the decorator objects.
  $("#live-desc").textContent = order.getDescription();
  $("#live-price").textContent = money(order.getCost());

  $("#sum-lines").innerHTML =
    `<li><span>${nameOf(state.coffee)}</span><span>${money(baseCost(state.coffee))}</span></li>` +
    state.toppings.map((k) => `<li><span>${TOPPINGS[k].LABEL}
      <button class="x" data-action="remove" data-key="${k}" aria-label="Remove ${TOPPINGS[k].LABEL}">×</button></span>
      <span>+${money(TOPPINGS[k].PRICE)}</span></li>`).join("");
  $("#sum-total").textContent = money(order.getCost());
}

/* ---------- Actions ---------- */
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.id);
  toast.id = setTimeout(() => t.classList.remove("show"), 1800);
}
function selectCoffee(key) {
  state.coffee = key;
  render();
  $("#customize").scrollIntoView({ behavior: "smooth" });
}
function addTopping(key) {
  if (state.toppings.includes(key)) { toast(TOPPINGS[key].LABEL + " is already added"); return; } // no duplicates
  state.toppings.push(key);
  render();
}
function removeTopping(key) {
  state.toppings = state.toppings.filter((k) => k !== key);
  render();
}
function clearOrder() {
  state.coffee = null; state.toppings = [];
  render();
  toast("Order cleared");
}
function placeOrder() {
  const order = buildOrder();
  if (!order) return;
  const number = "CC-" + Date.now().toString().slice(-6);
  $("#order-no").textContent = number;
  $("#receipt-lines").innerHTML =
    `<li><span>${nameOf(state.coffee)}</span><span>${money(baseCost(state.coffee))}</span></li>` +
    state.toppings.map((k) => `<li><span>${TOPPINGS[k].LABEL}</span><span>+${money(TOPPINGS[k].PRICE)}</span></li>`).join("");
  $("#receipt-desc").textContent = order.getDescription();
  $("#receipt-total").textContent = money(order.getCost());
  $("#receipt-time").textContent = new Date().toLocaleString();
  $("#confirm").hidden = false;
  $("#back-btn").focus();
}
function closeConfirmation(goToMenu) {
  $("#confirm").hidden = true;
  if (goToMenu) { state.coffee = null; state.toppings = []; render(); $("#menu").scrollIntoView({ behavior: "smooth" }); }
}

/* ---------- Events ---------- */
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const key = el.dataset.key;
  switch (el.dataset.action) {
    case "select": selectCoffee(key); break;
    case "toggle": state.toppings.includes(key) ? removeTopping(key) : addTopping(key); break;
    case "remove": removeTopping(key); break;
    case "clear": clearOrder(); break;
    case "place": placeOrder(); break;
    case "back": closeConfirmation(true); break;
  }
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#confirm").hidden) closeConfirmation(false); });
// Broken image -> friendly fallback (works for images added later too)
document.addEventListener("error", (e) => {
  if (e.target.tagName === "IMG" && !e.target.dataset.failed) { e.target.dataset.failed = "1"; e.target.src = FALLBACK_IMG; }
}, true);

renderMenus();
render();

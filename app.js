"use strict";

// ECB reference values per euro on 31 December 2024.
const rates = { EUR: 1, USD: 1.0389, JPY: 163.06, KRW: 1532.15, GBP: .82918, CAD: 1.4948, AUD: 1.6772, CHF: .9412, BRL: 6.4253, MXN: 21.5504 };
const $ = id => document.getElementById(id);
const byId = new Map(recipes.map(dish => [dish.id, dish]));
function findDish(value) {
  return byId.get(value) || recipes.find(dish => dish.name.includes(value));
}
function loadHistory() {
  try {
    const saved = JSON.parse(read("eatSelectHistory"));
    if (!Array.isArray(saved)) return [];
    const names = saved.map(entry => typeof entry === "string" ? entry : entry?.menu)
      .filter(name => typeof name === "string" && name.trim().length > 0 && name.length < 100)
      .map(name => findDish(name)?.id || name);
    return [...new Set(names)].slice(0, 12);
  } catch { return []; }
}
const historyEntries = loadHistory();
if (read("eatSelectHistory") !== null) save("eatSelectHistory", JSON.stringify(historyEntries));
try {
  localStorage.removeItem("eatSavedLocation");
  localStorage.removeItem("eatRecentLocations");
  sessionStorage.removeItem("eatPlaceCache");
} catch { /* Browsing still works without storage. */ }

const regionCurrencies = { KR: "KRW", JP: "JPY", US: "USD", GB: "GBP", CA: "CAD", AU: "AUD", CH: "CHF", DE: "EUR", AT: "EUR", ES: "EUR", FR: "EUR", BE: "EUR", PT: "EUR", BR: "BRL", MX: "MXN" };
const savedMarket = read("menuMarket");
const browserMarket = preferredLocales.map(tag => new Intl.Locale(tag).maximize().region)
  .find(code => Object.hasOwn(foodBudgets, code));
let market = Object.hasOwn(foodBudgets, savedMarket) ? savedMarket : browserMarket || "DE";
const savedCurrency = read("menuCurrency");
let currency = Object.hasOwn(rates, savedCurrency) ? savedCurrency : regionCurrencies[market];
const params = new URLSearchParams(location.search);
let active = findDish(params.get("menu")) || recipes[0];
let servings = active.serves;
let toastTimer;
const word = key => t(copy[key]);
const timeLabel = minutes => new Intl.NumberFormat(locale(), { style: "unit", unit: "minute", unitDisplay: "short" }).format(minutes);
function yieldLabel(n) {
  return t([n + "인분", n + (n === 1 ? " serving" : " servings"), n + "人分",
    n + (n === 1 ? " Portion" : " Portionen"), n + (n === 1 ? " ración" : " raciones"),
    n + (n === 1 ? " portion" : " portions"), n + (n === 1 ? " porção" : " porções")]);
}
function money(localAmount) {
  const converted = localAmount * rates[currency] / rates[regionCurrencies[market]];
  return new Intl.NumberFormat(locale(), { style: "currency", currency }).format(converted);
}

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}
function dishCard(dish) {
  const button = element("button", "dish-card");
  button.type = "button";
  const image = element("img");
  image.src = "/images/" + dish.id + ".jpg";
  image.alt = "";
  image.loading = "lazy";
  image.width = image.height = 80;
  const info = element("span", "dish-card-copy");
  info.append(element("strong", "", t(dish.name)), element("small", "", regionLabel(dish.country) + " · " + timeLabel(dish.time)));
  const arrow = element("span", "card-arrow", "↗");
  arrow.setAttribute("aria-hidden", "true");
  button.append(image, info, arrow);
  button.addEventListener("click", () => {
    currentSpin?.abort("select");
    if ($("library").open) $("library").close();
    selectDish(dish);
  });
  return button;
}
function renderCosts() {
  const perServing = localRecipeCost(active, market) / active.serves;
  $("price").textContent = money(perServing);
  $("budget").textContent = money(perServing * servings);
  $("budgetMarket").textContent = word("market") + " · " + regionLabel(market);
}
function renderPortions() {
  $("portions").value = String(servings);
  $("ingredients").replaceChildren(...active.ingredients.map(([ingredient, baseAmount, unit]) => {
    const amount = baseAmount * servings / active.serves;
    const formatted = new Intl.NumberFormat(locale(), { maximumFractionDigits: 2 }).format(amount);
    const [one, many = one] = t(units[unit]).split("|");
    const unitLabel = amount === 1 ? one : many;
    const quantity = language === "ja" && ["tsp", "tbsp"].includes(unit) ? unitLabel + formatted : (formatted + " " + unitLabel).trim();
    const li = element("li");
    li.append(element("span", "", t(ingredientNames[ingredient])), element("b", "", quantity));
    return li;
  }));
  renderCosts();
}
function renderDish() {
  $("heroImage").src = "/images/" + active.id + ".jpg";
  $("countryLabel").textContent = regionLabel(active.country);
  $("dishName").textContent = $("recipeDish").textContent = t(active.name);
  $("recipePage").href = "/" + language + "/recipes/" + active.id + "/";
  $("dishIntro").textContent = t(active.intro);
  $("company").textContent = t(active.company);
  $("time").textContent = timeLabel(active.time);
  $("yield").textContent = yieldLabel(active.serves);
  $("steps").replaceChildren(...active.steps.map(step => element("li", "", t(step))));
  $("relatedList").replaceChildren(...active.related.map(id => dishCard(byId.get(id))));
  renderPortions();
}
function renderLanguage() {
  if (!document.documentElement.dataset.localizedHome) document.title = brand() + " · " + word("draw");
  document.querySelectorAll("[data-i18n]").forEach(node => { node.textContent = word(node.dataset.i18n); });
  $("currency").replaceChildren(...Object.keys(rates).map(code => new Option(code, code)));
  $("currency").value = currency;
  const markets = Object.keys(foodBudgets).map(code => new Option(regionLabel(code), code));
  markets.sort((a, b) => a.text.localeCompare(b.text, locale()));
  $("market").replaceChildren(...markets);
  $("market").value = market;
  $("privacyLink").href = "/privacy.html#" + language;
  $("closeDialog").setAttribute("aria-label", word("close"));
  $("portions").setAttribute("aria-label", word("portionLabel"));
  $("portions").replaceChildren(...Array.from({ length: 8 }, (_, i) => new Option(yieldLabel(i + 1), i + 1)));
  renderDish();
}
function selectDish(dish, keepDrawFocus = false) {
  active = dish;
  if (!keepDrawFocus) undrawn = undrawn.filter(candidate => candidate !== dish);
  servings = dish.serves;
  const previous = historyEntries.indexOf(dish.id);
  if (previous >= 0) historyEntries.splice(previous, 1);
  historyEntries.unshift(dish.id);
  historyEntries.splice(12);
  save("eatSelectHistory", JSON.stringify(historyEntries));
  renderDish();
  if (location.protocol.startsWith("http")) {
    const url = new URL(location.href);
    url.search = "";
    url.hash = "";
    url.searchParams.set("menu", active.id);
    window.history.replaceState(null, "", url);
  }
  if (!keepDrawFocus && window.matchMedia("(max-width: 700px)").matches) {
    $("dishName").focus({ preventScroll: true });
    $("dishName").scrollIntoView({ block: "center" });
  } else if (!keepDrawFocus) {
    $("dishName").focus({ preventScroll: true });
    $("pick").scrollIntoView({ block: "nearest" });
  }
  $("announcement").textContent = word("today") + " · " + t(dish.name);
}
function openLibrary(mode) {
  currentSpin?.abort("browse");
  const catalog = mode === "browse";
  $("dialogTitle").textContent = word(catalog ? "browse" : "history");
  const list = $("dialogList");
  if (catalog) list.replaceChildren(...recipes.map(dishCard));
  else if (!historyEntries.length) list.replaceChildren(element("p", "empty", word("empty")));
  else {
    list.replaceChildren(...historyEntries.map(key => {
      const dish = byId.get(key);
      if (dish) return dishCard(dish);
      const row = element("div", "old-entry");
      row.append(element("strong", "", key), element("small", "", word("old")));
      return row;
    }));
  }
  $("library").showModal();
}

let undrawn = [];
let currentSpin = null;
function showSpinState(running) {
  $("roulette").hidden = !running;
  $("dishStage").setAttribute("aria-busy", String(running));
  for (const [id, idleLabel] of [["drawLabel", "draw"], ["repeatLabel", "again"]]) {
    const key = running ? "skipSpin" : idleLabel;
    $(id).dataset.i18n = key;
    $(id).textContent = word(key);
  }
}
async function draw() {
  if (currentSpin) {
    currentSpin.abort("skip");
    return;
  }
  if (!undrawn.length) undrawn = recipes.filter(dish => dish !== active);
  const index = Math.floor(Math.random() * undrawn.length);
  const winner = undrawn[index];
  const controller = new AbortController();
  currentSpin = controller;
  $("dishStage").scrollIntoView({ block: "nearest" });
  $("drawButton").focus({ preventScroll: true });
  try {
    showSpinState(true);
    $("announcement").textContent = word("spinning");
    await spinDishWheel(winner, recipes, controller.signal);
    if (controller.signal.aborted && controller.signal.reason !== "skip") return;
    undrawn.splice(index, 1);
    selectDish(winner, true);
  } finally {
    currentSpin = null;
    showSpinState(false);
  }
}
for (const button of [$("drawButton"), $("drawAgain")]) {
  button.addEventListener("click", draw);
  button.addEventListener("keydown", event => {
    if (event.key === "Escape") currentSpin?.abort("skip");
  });
}
if ("IntersectionObserver" in window) {
  const drawVisibility = new IntersectionObserver(([entry]) => {
    document.body.classList.toggle("draw-above-screen", entry.boundingClientRect.bottom <= 0);
  });
  drawVisibility.observe($("drawButton"));
}
$("market").addEventListener("change", event => {
  market = event.target.value;
  save("menuMarket", market);
  renderCosts();
});
$("currency").addEventListener("change", event => {
  currency = event.target.value;
  save("menuCurrency", currency);
  renderCosts();
});
$("portions").addEventListener("change", event => {
  servings = Number(event.target.value);
  renderPortions();
});
$("historyButton").addEventListener("click", () => openLibrary("history"));
$("browseButton").addEventListener("click", () => openLibrary("browse"));
$("closeDialog").addEventListener("click", () => $("library").close());
$("library").addEventListener("click", event => {
  if (event.target !== $("library")) return;
  const rect = $("library").getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) $("library").close();
});
$("shareButton").addEventListener("click", async () => {
  const url = new URL(document.querySelector('link[rel="canonical"]').href);
  url.searchParams.set("menu", active.id);
  try {
    if (navigator.share) {
      await navigator.share({ title: t(active.name), url: url.href });
      return;
    }
  } catch (error) { if (error.name === "AbortError") return; }
  try {
    await navigator.clipboard.writeText(url.href);
    $("toast").textContent = word("copied");
    $("toast").hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { $("toast").hidden = true; }, 2400);
  } catch { window.prompt(word("copyLink"), url.href); }
});
initLanguagePicker(renderLanguage);

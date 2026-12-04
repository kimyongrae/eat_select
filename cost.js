"use strict";

const rates = { EUR: 1, USD: 1.0389, JPY: 163.06, KRW: 1532.15, GBP: .82918, CAD: 1.4948, AUD: 1.6772, CHF: .9412, BRL: 6.4253, MXN: 21.5504 };
const regionCurrencies = { KR: "KRW", JP: "JPY", US: "USD", GB: "GBP", CA: "CAD", AU: "AUD", CH: "CHF", DE: "EUR", AT: "EUR", ES: "EUR", FR: "EUR", BE: "EUR", PT: "EUR", BR: "BRL", MX: "MXN" };
const dishSelect = document.getElementById("costDish");
const marketSelect = document.getElementById("costMarket");
const currencySelect = document.getElementById("costCurrency");
const portionsSelect = document.getElementById("costPortions");
const result = document.getElementById("costResult");
const savedMarket = read("menuMarket");
const browserMarket = preferredLocales.map(tag => new Intl.Locale(tag).maximize().region).find(code => Object.hasOwn(foodBudgets, code));
marketSelect.value = Object.hasOwn(foodBudgets, savedMarket) ? savedMarket : browserMarket || "DE";
const savedCurrency = read("menuCurrency");
currencySelect.value = Object.hasOwn(rates, savedCurrency) ? savedCurrency : regionCurrencies[marketSelect.value];
const requestedDish = new URLSearchParams(location.search).get("menu");
if (recipes.some(dish => dish.id === requestedDish)) dishSelect.value = requestedDish;

function updateCost() {
  const dish = recipes.find(item => item.id === dishSelect.value);
  const market = marketSelect.value;
  const currency = currencySelect.value;
  const total = localRecipeCost(dish, market) / dish.serves * Number(portionsSelect.value);
  result.textContent = new Intl.NumberFormat(locale(), { style: "currency", currency }).format(total * rates[currency] / rates[regionCurrencies[market]]);
  document.getElementById("costRecipeLink").href = `/${language}/recipes/${dish.id}/`;
}
for (const field of [dishSelect, marketSelect, currencySelect, portionsSelect]) field.addEventListener("change", updateCost);
marketSelect.addEventListener("change", () => save("menuMarket", marketSelect.value));
currencySelect.addEventListener("change", () => save("menuCurrency", currencySelect.value));
updateCost();

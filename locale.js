"use strict";

// Recipe and interface translations follow this order.
const languageCodes = ["ko", "en", "ja", "de", "es", "fr", "pt"];
const languageNames = ["한국어", "English", "日本語", "Deutsch", "Español", "Français", "Português"];
function read(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function save(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Storage is optional. */ }
}
const preferredLocales = navigator.languages?.length ? Array.from(navigator.languages) : [navigator.language || "en"];
const baseLanguage = tag => tag.toLowerCase().split("-")[0];
const savedLanguage = read("menuLanguage");
const pageLanguage = document.documentElement.dataset.language;
let language = languageCodes.includes(pageLanguage) ? pageLanguage : languageCodes.includes(savedLanguage) ? savedLanguage :
  preferredLocales.map(baseLanguage).find(code => languageCodes.includes(code)) || "en";
const t = translations => translations[languageCodes.indexOf(language)];
const locale = () => preferredLocales.find(tag => baseLanguage(tag) === language) || language;
const brand = () => language === "ko" ? "푸드로또" : "Food Lotto";
const regionLabel = code => new Intl.DisplayNames(locale(), { type: "region" }).of(code);
function initLanguagePicker(render) {
  const picker = document.getElementById("language");
  picker.replaceChildren(...languageCodes.map((code, index) => {
    const option = new Option(languageNames[index], code);
    option.lang = code;
    return option;
  }));
  function update() {
    document.documentElement.lang = locale();
    picker.value = language;
    picker.setAttribute("aria-label", t(["언어", "Language", "言語", "Sprache", "Idioma", "Langue", "Idioma"]));
    for (const node of document.querySelectorAll("[data-brand]")) node.textContent = brand();
    render();
  }
  picker.addEventListener("change", () => {
    language = picker.value;
    save("menuLanguage", language);
    if (document.documentElement.dataset.localizedHome === "true" && location.protocol.startsWith("http")) {
      location.href = (language === "ko" ? "/" : "/" + language + "/") + location.search + location.hash;
      return;
    }
    update();
  });
  update();
}

"use strict";

const requestedLanguage = location.hash.slice(1);
if (languageCodes.includes(requestedLanguage)) language = requestedLanguage;
initLanguagePicker(() => {
  for (const article of document.querySelectorAll(".policy article")) {
    article.hidden = article.lang !== language;
  }
  const title = document.querySelector(".policy article:not([hidden]) h1").textContent;
  document.title = title + " · " + brand();
  if (location.protocol.startsWith("http")) history.replaceState(null, "", "#" + language);
});

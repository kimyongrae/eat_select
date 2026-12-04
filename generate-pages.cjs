"use strict";

// Build crawlable pages from the same translated recipes used by the picker.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = __dirname;
const output = path.join(root, "dist");
const origin = "https://foodlotto.dayrvia.com";
const languages = ["ko", "en", "ja", "de", "es", "fr", "pt"];
const names = ["한국어", "English", "日本語", "Deutsch", "Español", "Français", "Português"];
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const data = vm.runInNewContext(read("recipes.js") + "\n" + read("labels.js") + "\n({ recipes, ingredientNames, units, copy })");
const byId = new Map(data.recipes.map(recipe => [recipe.id, recipe]));
const escape = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
const homePath = lang => lang === "ko" ? "/" : `/${lang}/`;
const recipePath = (lang, id) => `/${lang}/recipes/${id}/`;
const alternates = paths => languages.map((lang, i) => `<link rel="alternate" hreflang="${lang}" href="${origin}${paths[i]}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${origin}${paths[1]}">`;
const write = (urlPath, contents) => {
  const directory = path.join(output, urlPath);
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, "index.html"), contents);
};

const text = [
  { title: "오늘 뭐 먹지? 메뉴 추천 룰렛과 레시피 | 푸드로또", description: "오늘 먹을 메뉴를 룰렛으로 정하고 세계 요리의 재료와 레시피를 확인하세요.", list: "요리별 레시피", how: "메뉴 뽑는 방법", intro: "메뉴 뽑기를 누르면 요리 하나가 무작위로 선택됩니다. 마음에 드는 메뉴의 재료와 조리 순서를 확인하고 인분을 바꿔 보세요.", faq: "자주 묻는 질문", q1: "재료비는 어떻게 계산하나요?", a1: "선택한 국가의 식비 자료와 예시 재료비를 바탕으로 추정합니다. 실제 매장 가격은 다를 수 있습니다.", q2: "추천 기록은 어디에 저장되나요?", a2: "추천 기록은 이 브라우저에 저장됩니다. 브라우저 데이터를 지우면 기록도 삭제될 수 있습니다.", choose: "메뉴 룰렛으로 돌아가기", servings: "기본 분량", minutes: "분", recipeSuffix: "레시피", related: "함께 볼 레시피", use: "이 요리를 메뉴 뽑기에서 열어 인분과 예상 재료비를 확인할 수 있습니다." },
  { title: "What to eat? Random meal picker and recipes | Food Lotto", description: "Pick a meal at random and explore ingredients and simple recipes from around the world.", list: "Browse recipes", how: "How to use the meal picker", intro: "Press Pick a dish to choose a meal at random. Explore its ingredients and steps, then adjust the number of servings.", faq: "Frequently asked questions", q1: "How are ingredient costs estimated?", a1: "Estimates combine example ingredient costs with food cost data for your chosen country. Actual shop prices vary.", q2: "Where is my pick history stored?", a2: "Your recent picks are stored in this browser and may be lost when you clear browser data.", choose: "Open the meal picker", servings: "Recipe yield", minutes: "min", recipeSuffix: "recipe", related: "Related recipes", use: "Open this dish in the meal picker to adjust servings and see estimated ingredient costs." },
  { title: "今日のご飯は？料理ルーレットとレシピ | Food Lotto", description: "料理をランダムに選び、世界の料理の材料と作り方をチェック。", list: "レシピ一覧", how: "料理ルーレットの使い方", intro: "料理を選ぶボタンで料理がランダムに決まります。材料と作り方を確認し、人数も変更できます。", faq: "よくある質問", q1: "材料費はどう計算しますか？", a1: "選んだ国の食費データと参考材料費から推定します。実際の店頭価格とは異なります。", q2: "履歴はどこに保存されますか？", a2: "履歴はこのブラウザに保存されます。ブラウザのデータを消すと削除されることがあります。", choose: "料理ルーレットを開く", servings: "基本の分量", minutes: "分", recipeSuffix: "レシピ", related: "こちらのレシピも", use: "料理ルーレットで人数と材料費の目安を確認できます。" },
  { title: "Was essen? Zufällige Rezeptideen | Food Lotto", description: "Lass ein Gericht auslosen und entdecke Zutaten und einfache Rezepte aus aller Welt.", list: "Rezepte entdecken", how: "So funktioniert die Auswahl", intro: "Lass ein Gericht zufällig auswählen. Sieh dir Zutaten und Schritte an und passe die Portionenzahl an.", faq: "Häufige Fragen", q1: "Wie werden Zutatenkosten geschätzt?", a1: "Die Schätzung kombiniert beispielhafte Zutatenkosten mit Lebensmitteldaten des gewählten Landes. Ladenpreise können abweichen.", q2: "Wo wird der Verlauf gespeichert?", a2: "Der Verlauf bleibt in diesem Browser und kann beim Löschen der Browserdaten verloren gehen.", choose: "Gerichtsauswahl öffnen", servings: "Rezeptmenge", minutes: "Min.", recipeSuffix: "Rezept", related: "Ähnliche Rezepte", use: "Öffne das Gericht in der Auswahl, um Portionen und geschätzte Zutatenkosten anzupassen." },
  { title: "¿Qué comer? Selector de platos y recetas | Food Lotto", description: "Elige un plato al azar y descubre ingredientes y recetas sencillas de todo el mundo.", list: "Explorar recetas", how: "Cómo usar el selector", intro: "Pulsa el botón para elegir un plato al azar. Consulta los ingredientes y los pasos y ajusta las raciones.", faq: "Preguntas frecuentes", q1: "¿Cómo se estima el coste de ingredientes?", a1: "Combinamos costes orientativos con datos alimentarios del país elegido. Los precios reales pueden variar.", q2: "¿Dónde se guarda el historial?", a2: "Las selecciones se guardan en este navegador y pueden desaparecer al borrar sus datos.", choose: "Abrir el selector de platos", servings: "Raciones de la receta", minutes: "min", recipeSuffix: "receta", related: "Recetas relacionadas", use: "Abre este plato en el selector para ajustar raciones y consultar el coste estimado." },
  { title: "Que manger ? Tirage de plats et recettes | Food Lotto", description: "Tirez un plat au hasard et découvrez des ingrédients et recettes simples du monde entier.", list: "Découvrir les recettes", how: "Comment utiliser le tirage", intro: "Lancez le tirage pour choisir un plat au hasard. Consultez les ingrédients et les étapes puis ajustez les portions.", faq: "Questions fréquentes", q1: "Comment le coût des ingrédients est-il estimé ?", a1: "Nous combinons des coûts indicatifs avec des données alimentaires du pays choisi. Les prix en magasin peuvent varier.", q2: "Où l’historique est-il enregistré ?", a2: "Les derniers choix restent dans ce navigateur et peuvent disparaître si vous effacez ses données.", choose: "Ouvrir le tirage", servings: "Quantité de la recette", minutes: "min", recipeSuffix: "recette", related: "Recettes associées", use: "Ouvrez ce plat dans le tirage pour ajuster les portions et voir le coût estimé." },
  { title: "O que comer? Sorteador de pratos e receitas | Food Lotto", description: "Sorteie uma refeição e descubra ingredientes e receitas simples de todo o mundo.", list: "Explorar receitas", how: "Como usar o sorteador", intro: "Toque no botão para escolher um prato ao acaso. Veja os ingredientes e as etapas e ajuste as porções.", faq: "Perguntas frequentes", q1: "Como é estimado o custo dos ingredientes?", a1: "Combinamos custos indicativos com dados alimentares do país escolhido. Os preços nas lojas podem variar.", q2: "Onde fica salvo o histórico?", a2: "As escolhas ficam neste navegador e podem ser apagadas ao limpar os dados de navegação.", choose: "Abrir o sorteador", servings: "Rendimento", minutes: "min", recipeSuffix: "receita", related: "Receitas relacionadas", use: "Abra este prato no sorteador para ajustar as porções e consultar o custo estimado." }
];

const costText = [
  ["재료비 계산기", "요리와 인분, 장보는 국가를 선택해 예상 재료비를 계산해 보세요.", "요리 선택", "예상 재료비", "레시피 보기"],
  ["Recipe cost calculator", "Choose a dish, serving count and shopping country to estimate ingredient costs.", "Choose a dish", "Estimated ingredient cost", "View recipe"],
  ["材料費計算機", "料理、人数、買い物をする国を選び、材料費の目安を計算します。", "料理を選ぶ", "材料費の目安", "レシピを見る"],
  ["Rezeptkosten-Rechner", "Wähle Gericht, Portionen und Einkaufsland für eine Schätzung der Zutatenkosten.", "Gericht wählen", "Geschätzte Zutatenkosten", "Rezept ansehen"],
  ["Calculadora de ingredientes", "Elige un plato, las raciones y el país de compra para estimar el coste.", "Elegir plato", "Coste estimado", "Ver receta"],
  ["Calculateur de coût des recettes", "Choisissez un plat, les portions et le pays d’achat pour estimer le coût des ingrédients.", "Choisir un plat", "Coût estimé des ingrédients", "Voir la recette"],
  ["Calculadora de custo de receitas", "Escolha um prato, as porções e o país de compra para estimar o custo dos ingredientes.", "Escolher prato", "Custo estimado dos ingredientes", "Ver receita"]
];

const template = read("index.html");
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION || "";
if (googleVerification && !/^[A-Za-z0-9_-]+$/.test(googleVerification)) throw new Error("Invalid GOOGLE_SITE_VERIFICATION value");
const urls = [];
for (const [i, lang] of languages.entries()) {
  const copy = text[i];
  const cost = costText[i];
  const brand = lang === "ko" ? "푸드로또" : "Food Lotto";
  const home = homePath(lang);
  const recipeLinks = data.recipes.map(recipe => `<li><a href="${recipePath(lang, recipe.id)}">${escape(recipe.name[i])}</a></li>`).join("");
  const discover = `<section class="discover" aria-labelledby="discover-title"><h2 id="discover-title">${escape(copy.list)}</h2><ul class="recipe-links">${recipeLinks}</ul><p><a href="/${lang}/ingredient-cost/">${escape(cost[0])} ↗</a></p><h2>${escape(copy.how)}</h2><p>${escape(copy.intro)}</p><h2>${escape(copy.faq)}</h2><details><summary>${escape(copy.q1)}</summary><p>${escape(copy.a1)}</p></details><details><summary>${escape(copy.q2)}</summary><p>${escape(copy.a2)}</p></details></section>`;
  let html = template.replace('<html lang="ko">', `<html lang="${lang}" data-language="${lang}" data-localized-home="true">`)
    .replace('<meta charset="utf-8">', `<meta charset="utf-8">${googleVerification ? `\n  <meta name="google-site-verification" content="${googleVerification}">` : ""}`)
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(copy.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escape(copy.description)}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escape(copy.title)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escape(copy.description)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${origin}${home}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${origin}${home}">\n  ${alternates(languages.map(homePath))}`)
    .replace('data-i18n="homeTitle">오늘 뭐 먹지? 메뉴 추천 룰렛', `data-i18n="homeTitle">${escape(data.copy.homeTitle[i])}`)
    .replace('<span data-brand>푸드로또</span>', `<span data-brand>${brand}</span>`)
    .replace('tabindex="-1">토마토 스파게티</h2><p class="description" id="dishIntro"></p>', `tabindex="-1">${escape(data.recipes[0].name[i])}</h2><p class="description" id="dishIntro">${escape(data.recipes[0].intro[i])}</p>`)
    .replace("  </main>", `    ${discover}\n  </main>`);
  // Translate the static interface as well as the interactive version.
  html = html.replace(/(data-i18n="([^"]+)"[^>]*>)[^<]*/g, (match, start, key) => data.copy[key] ? start + escape(data.copy[key][i]) : match);
  write(home, html);
  urls.push(origin + home);

  const costPath = `/${lang}/ingredient-cost/`;
  const dishOptions = data.recipes.map(dish => `<option value="${dish.id}">${escape(dish.name[i])}</option>`).join("");
  const regions = ["KR", "JP", "US", "GB", "CA", "AU", "CH", "DE", "AT", "ES", "FR", "BE", "PT", "BR", "MX"];
  const regionNames = new Intl.DisplayNames(lang, { type: "region" });
  const regionOptions = regions.map(code => `<option value="${code}">${escape(regionNames.of(code))}</option>`).join("");
  const currencyOptions = ["EUR", "USD", "JPY", "KRW", "GBP", "CAD", "AUD", "CHF", "BRL", "MXN"].map(code => `<option>${code}</option>`).join("");
  const portionOptions = Array.from({ length: 8 }, (_, index) => `<option value="${index + 1}">${index + 1}</option>`).join("");
  const costLanguages = languages.map((code, n) => `<a hreflang="${code}" href="/${code}/ingredient-cost/">${names[n]}</a>`).join("");
  const costMarkup = `<!doctype html><html lang="${lang}" data-language="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(cost[0])} | ${brand}</title><meta name="description" content="${escape(cost[1])}"><link rel="canonical" href="${origin}${costPath}">${alternates(languages.map(code => `/${code}/ingredient-cost/`))}<link rel="stylesheet" href="/styles.css"><script src="/locale.js" defer></script><script src="/recipes.js" defer></script><script src="/prices.js" defer></script><script src="/cost.js" defer></script></head><body><header class="mast"><div class="wrap topbar"><a class="brand" href="${home}"><i class="die" aria-hidden="true"></i>${brand}</a></div></header><main class="wrap"><article class="static-recipe"><h1>${escape(cost[0])}</h1><p>${escape(cost[1])}</p><div class="cost-form"><label>${escape(cost[2])}<select id="costDish">${dishOptions}</select></label><label>${escape(data.copy.market[i])}<select id="costMarket">${regionOptions}</select></label><label>${escape(data.copy.currency[i])}<select id="costCurrency">${currencyOptions}</select></label><label>${escape(data.copy.portionLabel[i])}<select id="costPortions">${portionOptions}</select></label><p>${escape(cost[3])} <strong id="costResult" aria-live="polite">—</strong></p><a id="costRecipeLink" href="${recipePath(lang, data.recipes[0].id)}">${escape(cost[4])} ↗</a></div><section class="discover"><h2>${escape(copy.faq)}</h2><h3>${escape(copy.q1)}</h3><p>${escape(data.copy.priceNote[i])}</p><a href="https://www.fao.org/faostat/en/#data/CAHD" rel="noopener noreferrer">${escape(data.copy.foodSource[i])}</a></section><p><a href="${home}">${escape(copy.choose)} ↗</a></p><nav class="language-links" aria-label="Language">${costLanguages}</nav></article></main><footer class="wrap"><a href="/privacy.html#${lang}">${escape(data.copy.privacy[i])}</a></footer></body></html>`;
  write(costPath, costMarkup);
  urls.push(origin + costPath);

  for (const recipe of data.recipes) {
    const url = recipePath(lang, recipe.id);
    const title = `${recipe.name[i]} ${copy.recipeSuffix} | ${brand}`;
    const ingredients = recipe.ingredients.map(([name, amount, unit]) => {
      const translatedUnit = data.units[unit][i].split("|")[amount === 1 ? 0 : 1] || data.units[unit][i].split("|")[0];
      return `<li>${escape(data.ingredientNames[name][i])} — ${escape(amount)} ${escape(translatedUnit)}</li>`;
    }).join("");
    const steps = recipe.steps.map(step => `<li>${escape(step[i])}</li>`).join("");
    const related = recipe.related.map(id => `<li><a href="${recipePath(lang, id)}">${escape(byId.get(id).name[i])}</a></li>`).join("");
    const languageLinks = languages.map((code, n) => `<a hreflang="${code}" href="${recipePath(code, recipe.id)}">${names[n]}</a>`).join("");
    const markup = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(title)}</title><meta name="description" content="${escape(recipe.intro[i])}"><link rel="canonical" href="${origin}${url}">${alternates(languages.map(code => recipePath(code, recipe.id)))}<meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(recipe.intro[i])}"><meta property="og:url" content="${origin}${url}"><meta property="og:type" content="article"><link rel="stylesheet" href="/styles.css"></head><body><header class="mast"><div class="wrap topbar"><a class="brand" href="${home}"><i class="die" aria-hidden="true"></i>${brand}</a></div></header><main class="wrap"><article class="static-recipe"><h1>${escape(recipe.name[i])} ${escape(copy.recipeSuffix)}</h1><p>${escape(recipe.intro[i])}</p><p>${escape(copy.servings)} · ${recipe.serves} &nbsp; | &nbsp; ${recipe.time} ${escape(copy.minutes)}</p><img src="/images/${recipe.id}.jpg" alt="${escape(recipe.name[i])}" width="720" height="720"><h2>${escape(data.copy.ingredients[i])}</h2><ul>${ingredients}</ul><h2>${escape(data.copy.method[i])}</h2><ol>${steps}</ol><p>${escape(copy.use)}</p><a class="primary" href="${home}?menu=${recipe.id}">${escape(copy.choose)}</a><p><a href="/${lang}/ingredient-cost/?menu=${recipe.id}">${escape(cost[0])} ↗</a></p><section class="discover"><h2>${escape(copy.related)}</h2><ul class="recipe-links">${related}</ul></section><nav class="language-links" aria-label="Language">${languageLinks}</nav></article></main><footer class="wrap"><a href="/privacy.html#${lang}">${escape(data.copy.privacy[i])}</a></footer></body></html>`;
    write(url, markup);
    urls.push(origin + url);
  }
}
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(url => `  <url><loc>${escape(url)}</loc></url>`).join("\n") + '\n</urlset>\n';
fs.writeFileSync(path.join(output, "sitemap.xml"), sitemap);

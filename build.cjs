// Prepare the public upload separately from the repository and development tools.
const fs = require("node:fs");
const path = require("node:path");

const output = path.join(__dirname, "dist");
const files = [
  "index.html", "privacy.html", "styles.css", "locale.js", "labels.js",
  "recipes.js", "prices.js", "wheel.js", "app.js", "cost.js", "privacy.js", "_headers", "robots.txt", "rss", "rss.xml", "sitemap.xml"
];
fs.mkdirSync(path.join(output, "images"), { recursive: true });
for (const file of files) {
  fs.copyFileSync(path.join(__dirname, file), path.join(output, file));
}
for (const entry of fs.readdirSync(path.join(__dirname, "images"), { withFileTypes: true })) {
  if (entry.isFile() && /^[a-z0-9-]+\.jpg$/.test(entry.name)) {
    fs.copyFileSync(path.join(__dirname, "images", entry.name), path.join(output, "images", entry.name));
  }
}
require("./generate-pages.cjs");

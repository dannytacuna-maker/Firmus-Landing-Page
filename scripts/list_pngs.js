const fs = require("fs");
const html = fs.readFileSync(process.env.TEMP + "\\firmus2.html", "utf8");
const imgs = [...html.matchAll(/https:\/\/firmuscr\.com\/wp-content\/uploads\/[^"'>\s]+/g)].map(
  (m) => m[0],
);
[...new Set(imgs)]
  .filter((u) => /\.(png|svg|webp)/i.test(u))
  .forEach((u) => console.log(u));

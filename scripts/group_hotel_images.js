const fs = require("fs");
const html = fs.readFileSync(process.env.TEMP + "\\firmus2.html", "utf8");
const imgs = [
  ...new Set(
    [...html.matchAll(/https:\/\/firmuscr\.com\/wp-content\/uploads\/[^"'>\s]+/g)].map(
      (m) => m[0],
    ),
  ),
].filter((u) => /\.(jpe?g|png|webp)/i.test(u) && !/-\d{2,4}x\d{2,4}\./.test(u));

const groups = {
  lagarta: /lagarta|largarta/i,
  arenal: /arenal|manoa|hotsprings|hot-springs|la.?saca|junior.?suite|premium|superior/i,
  parador: /parador|manuel.?antonio|terraza|habitacion|garden-scaled|vista.?suite/i,
  chachagua: /chachagua/i,
  maquenque: /maquenque/i,
  canoa: /canoa.?aventura|canoa-aventura/i,
  cativo: /cativo|playa.?cativo/i,
};

for (const [key, re] of Object.entries(groups)) {
  console.log("\n==", key);
  imgs.filter((u) => re.test(u)).forEach((u) => console.log(u));
}

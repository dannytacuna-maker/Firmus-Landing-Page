const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..", "public", "brand", "galleries");

function dims(buf) {
  let w = 0,
    h = 0;
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length - 8) {
      if (buf[i] !== 0xff) {
        i++;
        continue;
      }
      const m = buf[i + 1];
      if (m >= 0xc0 && m <= 0xc3) {
        h = buf.readUInt16BE(i + 5);
        w = buf.readUInt16BE(i + 7);
        break;
      }
      const len = buf.readUInt16BE(i + 2);
      i += 2 + len;
    }
  } else if (
    buf.toString("ascii", 0, 4) === "RIFF" &&
    buf.toString("ascii", 8, 12) === "WEBP"
  ) {
    const chunk = buf.toString("ascii", 12, 16);
    if (chunk === "VP8 ") {
      w = buf.readUInt16LE(26) & 0x3fff;
      h = buf.readUInt16LE(28) & 0x3fff;
    } else if (chunk === "VP8X") {
      w = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
      h = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
    }
  }
  return { w, h };
}

async function download(url) {
  const res = await fetch(url, {
    headers: {
      "user-agent": "Mozilla/5.0 FirmusLandingBot/1.0",
      accept: "image/jpeg,image/webp,image/*",
    },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

async function firstOk(urls) {
  for (const url of urls) {
    try {
      const buf = await download(url);
      return { url, buf };
    } catch {}
  }
  throw new Error(`all failed: ${urls[0]}`);
}

// Experience-first galleries from official hotel/operator media.
// After download, convert any WebP responses to JPEG with sharp if needed.
const sets = {
  chachagua: [
    [
      "https://chachaguarainforesthotel.com/wp-content/uploads/2024/11/IMG-Slider-principal.jpg",
    ],
    [
      "https://chachaguarainforesthotel.com/wp-content/uploads/2025/06/amaca-3-1.jpg",
    ],
    [
      "https://chachaguarainforesthotel.com/wp-content/uploads/2025/08/jungletreehousev26.jpg",
    ],
    [
      "https://chachaguarainforesthotel.com/wp-content/uploads/2025/08/indoor2.jpg",
      "https://chachaguarainforesthotel.com/wp-content/uploads/2025/08/indoor2-scaled.jpg",
    ],
    [
      "https://chachaguarainforesthotel.com/wp-content/uploads/2025/08/DJI_20250710134413_0084_D-min.jpg",
      "https://chachaguarainforesthotel.com/wp-content/uploads/2025/08/DJI_20250710134413_0084_D-min-scaled.jpg",
    ],
  ],
  maquenque: [
    [
      "https://maquenquelodge.com/wp-content/uploads/2025/11/Maquenque0521-min-scaled.jpg",
    ],
    [
      "https://maquenquelodge.com/wp-content/uploads/2025/11/TOUR-DE-BOTE-min-scaled-e1762138612520.jpg",
    ],
    [
      "https://maquenquelodge.com/wp-content/uploads/2025/11/TOUR-DE-FINCA-MQQ1-min-2048x1365.jpg",
    ],
    [
      "https://maquenquelodge.com/wp-content/uploads/2025/11/RESTAURANTE-COMIDA-MQQ-2-min-scaled.jpg",
    ],
    [
      "https://maquenquelodge.com/wp-content/uploads/2025/12/Yoga-Maquenque-Lodge.jpg",
    ],
  ],
  canoa: [
    [
      "https://canoa-aventura.com/img/tours/safari-float-waterfall-combo/group-of-tourist-during-safari-float-experience-inmersed-in-the-jungle-hero.webp",
    ],
    [
      "https://canoa-aventura.com/img/tours/safari-float-river-tour/tourists-celebrating-after-river-float-tour-hero.webp",
    ],
    [
      "https://canoa-aventura.com/img/tours/bridges-waterfall-classic/strolling-the-hanging-bridges-of-la-fortuna-hero.webp",
    ],
    [
      "https://canoa-aventura.com/img/tours/bridges-waterfall-classic/natures-power-beauty-of-la-fortuna-waterfall-hero.webp",
    ],
    [
      "https://canoa-aventura.com/img/tours/safari-float-river-tour/amazing-river-balsa-tour-in-la-fortuna-hero.webp",
    ],
  ],
  cativo: [
    [
      "https://image-tc.galaxy.tf/wijpeg-3btps7ltmp8iphu5doi689sti/0-playa-cativo-lodge-aerial-2-foto-principal.jpg?width=1920",
    ],
    [
      "https://image-tc.galaxy.tf/wijpeg-akyw96f8ro7yjtg0kwmq0bg7p/restaurant.jpg?width=1920",
    ],
    [
      "https://image-tc.galaxy.tf/wijpeg-3jvzn6m4869hz1zeu0afavto9/coctel-cooking-picnic-55.jpg?crop=84%2C0%2C1333%2C1000&width=1920",
    ],
    [
      "https://image-tc.galaxy.tf/wijpeg-88otvkbnhxlxbcnb0jz95t1s/danta.jpg?crop=0%2C51%2C2000%2C1500&width=1920",
    ],
    [
      "https://image-tc.galaxy.tf/wijpeg-3ciaomzdflz2zcjx62xdcfhzj/cativo2025-20.jpg?width=1920",
    ],
  ],
  // Existing hotels kept for re-fetch convenience
  lagarta: [
    [
      "https://firmuscr.com/wp-content/uploads/2021/09/Largarta_Lodge_Nosara-Guanacaste.jpg",
    ],
    [
      "https://firmuscr.com/wp-content/uploads/2021/09/Largarta_Lodge_Nosara-Guanacaste08.jpg",
    ],
    [
      "https://firmuscr.com/wp-content/uploads/2021/09/Largarta_Lodge_Nosara-Guanacaste05.jpg",
    ],
    [
      "https://firmuscr.com/wp-content/uploads/2021/09/Largarta_Lodge_Nosara-Guanacaste03.jpg",
    ],
    [
      "https://firmuscr.com/wp-content/uploads/2021/09/Largarta_Lodge_Nosara-Guanacaste-02.jpg",
    ],
  ],
  arenal: [
    [
      "https://firmuscr.com/wp-content/uploads/2021/09/HotSprings-_-Arenal-Manoa-1170x600-1-scaled-min-2048x1535.jpg",
    ],
    [
      "https://firmuscr.com/wp-content/uploads/2021/09/2Junior-Suite-_-Arenal-Manoa-1170x600-1-scaled-min.jpg",
    ],
    [
      "https://firmuscr.com/wp-content/uploads/2021/09/Garden-Views-_-Arenal-Manoa-min_opt-1.jpg",
    ],
    [
      "https://firmuscr.com/wp-content/uploads/2021/09/Premium-_-Arenal-Manoa-min.jpg",
    ],
    [
      "https://firmuscr.com/wp-content/uploads/2021/09/La-Saca-_-Arenal-Manoa-1170x600-1-scaled-min.jpg",
    ],
  ],
  parador: [
    [
      "https://firmuscr.com/wp-content/uploads/2021/09/7-Parador-Vista-Suite-Room-2-scaled.jpg",
    ],
    [
      "https://firmuscr.com/wp-content/uploads/2021/09/1-Manuel-Antonio-Park.jpg",
    ],
    [
      "https://firmuscr.com/wp-content/uploads/2021/09/9-Terraza-Galeria-min.jpg",
    ],
    [
      "https://firmuscr.com/wp-content/uploads/2021/09/3-Manuel-Antonio-scaled_opt.jpg",
    ],
    [
      "https://firmuscr.com/wp-content/uploads/2021/09/Habitacion-Tropical02-min_opt.jpg",
    ],
  ],
};

(async () => {
  const only = process.argv.slice(2);
  const entries = Object.entries(sets).filter(
    ([hotel]) => !only.length || only.includes(hotel),
  );

  for (const [hotel, urlLists] of entries) {
    const dir = path.join(root, hotel);
    fs.mkdirSync(dir, { recursive: true });
    for (const f of fs.readdirSync(dir)) {
      if (/^\d{2}\./.test(f)) fs.unlinkSync(path.join(dir, f));
    }
    let i = 1;
    for (const urls of urlLists) {
      try {
        const { url, buf } = await firstOk(urls);
        const dest = path.join(dir, `${String(i).padStart(2, "0")}.jpg`);
        // If CDN returned WebP, leave raw bytes for a follow-up convert step;
        // otherwise write JPEG directly.
        const isWebp =
          buf.toString("ascii", 0, 4) === "RIFF" &&
          buf.toString("ascii", 8, 12) === "WEBP";
        if (isWebp) {
          try {
            const sharp = require("sharp");
            await sharp(buf)
              .rotate()
              .resize({
                width: 2048,
                height: 2048,
                fit: "inside",
                withoutEnlargement: true,
              })
              .jpeg({ quality: 82, mozjpeg: true })
              .toFile(dest);
          } catch {
            fs.writeFileSync(dest.replace(/\.jpg$/, ".webp"), buf);
            console.log(hotel, i, "webp saved (install sharp to convert)");
            i += 1;
            continue;
          }
        } else {
          // Downscale oversized JPEGs for web delivery
          try {
            const sharp = require("sharp");
            const meta = await sharp(buf).metadata();
            if ((meta.width || 0) > 2200 || (meta.height || 0) > 2200) {
              await sharp(buf)
                .rotate()
                .resize({
                  width: 2048,
                  height: 2048,
                  fit: "inside",
                  withoutEnlargement: true,
                })
                .jpeg({ quality: 82, mozjpeg: true })
                .toFile(dest);
            } else {
              fs.writeFileSync(dest, buf);
            }
          } catch {
            fs.writeFileSync(dest, buf);
          }
        }
        const out = fs.readFileSync(dest);
        const { w, h } = dims(out);
        console.log(
          hotel,
          i,
          `${w}x${h}`,
          `${Math.round(out.length / 1024)}KB`,
          url.slice(0, 100),
        );
        i += 1;
      } catch (e) {
        console.log(hotel, "fail", e.message);
      }
    }
  }
})();

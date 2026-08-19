const fs = require("fs");
const path = require("path");

const outDir = path.join(__dirname, "..", "public", "brand", "hotels");
fs.mkdirSync(outDir, { recursive: true });

const hotels = [
  {
    id: "lagarta",
    pages: ["https://www.lagartalodge.com/", "https://lagartalodge.com/"],
  },
  {
    id: "arenal",
    pages: ["https://arenalmanoa.com/", "https://www.arenalmanoa.com/"],
  },
  {
    id: "parador",
    pages: ["https://www.hotelparador.com/", "https://hotelparador.com/"],
  },
  {
    id: "chachagua",
    pages: ["https://chachaguarainforesthotel.com/"],
  },
  {
    id: "maquenque",
    pages: ["https://maquenquelodge.com/"],
  },
  {
    id: "canoa",
    pages: ["https://canoa-aventura.com/"],
  },
  {
    id: "cativo",
    pages: ["https://www.playacativo.com/"],
  },
];

function absolutize(base, src) {
  try {
    return new URL(src, base).href;
  } catch {
    return null;
  }
}

async function findLogo(pageUrl) {
  const res = await fetch(pageUrl, {
    headers: { "user-agent": "Mozilla/5.0 FirmusLandingBot/1.0" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`${pageUrl} ${res.status}`);
  const html = await res.text();
  const candidates = [];

  for (const m of html.matchAll(
    /(?:src|href|content)=["']([^"']*logo[^"']*\.(?:png|svg|webp|jpg|jpeg))["']/gi,
  )) {
    const abs = absolutize(pageUrl, m[1]);
    if (abs) candidates.push(abs);
  }
  for (const m of html.matchAll(
    /https?:\/\/[^"'>\s]+logo[^"'>\s]+\.(?:png|svg|webp|jpg|jpeg)/gi,
  )) {
    candidates.push(m[0]);
  }

  const ranked = [...new Set(candidates)].sort((a, b) => {
    const score = (u) =>
      (/logo/i.test(u) ? 10 : 0) +
      (/\.svg($|\?)/i.test(u) ? 5 : 0) +
      (/\.png($|\?)/i.test(u) ? 3 : 0) -
      u.length / 1000;
    return score(b) - score(a);
  });
  return ranked[0] || null;
}

async function download(url, dest) {
  const res = await fetch(url, {
    headers: { "user-agent": "Mozilla/5.0 FirmusLandingBot/1.0" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`download ${url} ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
  return buf.length;
}

(async () => {
  const manifest = {};
  for (const hotel of hotels) {
    let logoUrl = null;
    for (const page of hotel.pages) {
      try {
        logoUrl = await findLogo(page);
        if (logoUrl) {
          console.log(hotel.id, "found", logoUrl, "via", page);
          break;
        }
      } catch (e) {
        console.log(hotel.id, "page fail", page, e.message);
      }
    }
    if (!logoUrl) {
      console.log(hotel.id, "NO LOGO FOUND");
      continue;
    }
    const ext = (logoUrl.split("?")[0].match(/\.([a-z0-9]+)$/i) || [, "png"])[1];
    const dest = path.join(outDir, `${hotel.id}.${ext.toLowerCase()}`);
    try {
      const size = await download(logoUrl, dest);
      console.log(hotel.id, "saved", dest, size);
      manifest[hotel.id] = `/brand/hotels/${hotel.id}.${ext.toLowerCase()}`;
    } catch (e) {
      console.log(hotel.id, "download fail", e.message);
    }
  }
  fs.writeFileSync(
    path.join(outDir, "manifest.json"),
    JSON.stringify(manifest, null, 2),
  );
  console.log("MANIFEST", manifest);
})();

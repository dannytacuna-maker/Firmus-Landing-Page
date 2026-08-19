const fs = require("fs");
const path = require("path");

const outDir = path.join(__dirname, "..", "public", "brand", "hotels");

async function save(url, dest) {
  const res = await fetch(url, {
    headers: { "user-agent": "Mozilla/5.0" },
    redirect: "follow",
  });
  console.log(url, res.status, res.headers.get("content-type"));
  if (!res.ok) return false;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 500) return false;
  fs.writeFileSync(dest, buf);
  console.log("saved", dest, buf.length);
  return true;
}

async function scrape(pageUrl) {
  const res = await fetch(pageUrl, {
    headers: { "user-agent": "Mozilla/5.0" },
    redirect: "follow",
  });
  const html = await res.text();
  fs.writeFileSync(path.join(process.env.TEMP, "scrape-tmp.html"), html);
  const srcs = [...html.matchAll(/(?:src|content|href)=["']([^"']+)["']/gi)].map(
    (m) => m[1],
  );
  return [...new Set(srcs)].filter((u) =>
    /logo|brand|header|mark/i.test(u),
  );
}

(async () => {
  console.log("LAGARTA CANDIDATES");
  const lagartaUrls = [
    "https://www.lagartalodge.com/fileadmin/template_lagarta/images/logo-share.png",
    "https://www.lagartalodge.com/fileadmin/template_lagarta/images/logo.png",
    "https://www.lagartalodge.com/fileadmin/template_lagarta/Images/logo.png",
    "https://www.lagartalodge.com/fileadmin/user_upload/logo.png",
  ];
  for (const u of lagartaUrls) {
    if (await save(u, path.join(outDir, "lagarta.png"))) break;
  }
  try {
    const c = await scrape("https://www.lagartalodge.com/");
    console.log(c.slice(0, 30).join("\n"));
  } catch (e) {
    console.log(e.message);
  }

  console.log("ARENAL CANDIDATES");
  try {
    const c = await scrape("https://arenalmanoa.com/");
    console.log(c.slice(0, 40).join("\n"));
    for (const rel of c) {
      let abs = rel;
      try {
        abs = new URL(rel, "https://arenalmanoa.com/").href;
      } catch {}
      if (/\.(png|svg|webp|jpg|jpeg)(\?|$)/i.test(abs)) {
        const ok = await save(abs, path.join(outDir, "arenal-logo-tmp"));
        if (ok) {
          const ext = (abs.split("?")[0].match(/\.([a-z0-9]+)$/i) || [, "png"])[1];
          fs.renameSync(
            path.join(outDir, "arenal-logo-tmp"),
            path.join(outDir, `arenal.${ext.toLowerCase()}`),
          );
          break;
        }
      }
    }
  } catch (e) {
    console.log(e.message);
  }
})();

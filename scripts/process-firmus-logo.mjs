import sharp from "sharp";
import fs from "fs";
import path from "path";

const assets =
  "C:/Users/danny/.cursor/projects/c-Users-danny-Projects-firmus-landing/assets";
const outDir = "C:/Users/danny/Projects/firmus-landing/public/brand";

const CANONICAL = path.join(
  assets,
  "c__Users_danny_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_ChatGPT_Image_Aug_4__2026__05_31_45_AM-7ef9fb1c-b89a-4e63-baca-9f369264d2db.png",
);

if (!fs.existsSync(CANONICAL)) {
  throw new Error(`Canonical logo missing: ${CANONICAL}`);
}

/** Brand orange sampled from official lockup; do not invent a new hue. */
function sampleBrandOrange(data, w, h) {
  let sumR = 0,
    sumG = 0,
    sumB = 0,
    n = 0;
  for (let i = 0; i < w * h; i++) {
    const o = i * 4;
    const r = data[o],
      g = data[o + 1],
      b = data[o + 2];
    if (r > 180 && r >= g + 40 && r >= b + 50 && g < 160 && b < 120) {
      sumR += r;
      sumG += g;
      sumB += b;
      n++;
    }
  }
  if (n < 100) return [239, 64, 35];
  return [Math.round(sumR / n), Math.round(sumG / n), Math.round(sumB / n)];
}

function isWhiteCanvas(r, g, b) {
  return r >= 248 && g >= 248 && b >= 248;
}

function isOrangeLike(r, g, b) {
  return r > 140 && r >= g + 25 && r >= b + 30 && g < 200 && b < 160;
}

function isNearBlack(r, g, b) {
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const sat = Math.max(r, g, b) - Math.min(r, g, b);
  return lum < 90 && sat < 40;
}

/**
 * mode: "light" → black ink (official)
 * mode: "dark"  → white ink (on-dark)
 * Orange stays orange. White canvas → transparent.
 */
function processVariant(data, w, h, mode, orange) {
  const [or, og, ob] = orange;
  const ink = mode === "dark" ? 255 : 18;
  const out = Buffer.alloc(w * h * 4);

  for (let i = 0; i < w * h; i++) {
    const o = i * 4;
    const r = data[o],
      g = data[o + 1],
      b = data[o + 2];

    if (isWhiteCanvas(r, g, b)) {
      out[o] = out[o + 1] = out[o + 2] = 0;
      out[o + 3] = 0;
      continue;
    }

    if (isOrangeLike(r, g, b)) {
      // Reconstruct coverage from how much white is mixed into the orange
      let aR = or < 255 ? (255 - r) / (255 - or) : 1;
      let aG = og < 255 ? (255 - g) / (255 - og) : 1;
      let aB = ob < 255 ? (255 - b) / (255 - ob) : 1;
      let a = Math.min(1, Math.max(0, Math.max(aR, aG, aB)));
      // Snap near-solid orange to fully opaque brand color (kill fringe)
      if (a > 0.55) a = 1;
      if (a < 0.08) {
        out[o] = out[o + 1] = out[o + 2] = 0;
        out[o + 3] = 0;
        continue;
      }
      out[o] = or;
      out[o + 1] = og;
      out[o + 2] = ob;
      out[o + 3] = Math.round(a * 255);
      continue;
    }

    const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    // Coverage of dark ink on white: darker → more opaque
    let a = Math.min(1, (1 - lum) * 1.12);

    // Near-black letterforms → solid ink, no gray fringe
    if (isNearBlack(r, g, b) || a > 0.72) a = 1;
    if (a < 0.08) {
      out[o] = out[o + 1] = out[o + 2] = 0;
      out[o + 3] = 0;
      continue;
    }

    out[o] = ink;
    out[o + 1] = ink;
    out[o + 2] = ink;
    out[o + 3] = Math.round(a * 255);
  }
  return out;
}

function contentBBox(rgba, w, h, pad = 24) {
  let minX = w,
    minY = h,
    maxX = 0,
    maxY = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const a = rgba[(y * w + x) * 4 + 3];
      if (a > 8) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < minX) throw new Error("No opaque content found");
  minX = Math.max(0, minX - pad);
  minY = Math.max(0, minY - pad);
  maxX = Math.min(w - 1, maxX + pad);
  maxY = Math.min(h - 1, maxY + pad);
  return {
    left: minX,
    top: minY,
    width: maxX - minX + 1,
    height: maxY - minY + 1,
  };
}

function cropRgba(rgba, w, box) {
  const cropped = Buffer.alloc(box.width * box.height * 4);
  for (let y = 0; y < box.height; y++) {
    for (let x = 0; x < box.width; x++) {
      const si = ((box.top + y) * w + (box.left + x)) * 4;
      const di = (y * box.width + x) * 4;
      rgba.copy(cropped, di, si, si + 4);
    }
  }
  return cropped;
}

async function writeVariant(rgba, box, outName) {
  const cropped = cropRgba(rgba, box._srcW, box);
  const targetW = Math.max(box.width, 1400);
  const scale = targetW / box.width;
  const targetH = Math.round(box.height * scale);
  const outPath = path.join(outDir, outName);

  await sharp(cropped, {
    raw: { width: box.width, height: box.height, channels: 4 },
  })
    .resize(targetW, targetH, { kernel: sharp.kernel.lanczos3 })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(outPath);

  const meta = await sharp(outPath).metadata();
  const check = await sharp(outPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  let opaque = 0,
    trans = 0,
    semi = 0,
    whiteBg = 0;
  for (let i = 0; i < check.data.length; i += 4) {
    const r = check.data[i],
      g = check.data[i + 1],
      b = check.data[i + 2],
      a = check.data[i + 3];
    if (a === 0) trans++;
    else if (a === 255) opaque++;
    else semi++;
    if (a > 250 && r > 250 && g > 250 && b > 250) whiteBg++;
  }
  console.log(outName, `${meta.width}x${meta.height}`, {
    opaque,
    trans,
    semi,
    whiteBg,
    bytes: fs.statSync(outPath).size,
  });
  return outPath;
}

const { data, info } = await sharp(CANONICAL)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const orange = sampleBrandOrange(data, w, h);
console.log("canonical", CANONICAL);
console.log("sampled orange", orange);

const light = processVariant(data, w, h, "light", orange);
const dark = processVariant(data, w, h, "dark", orange);
const box = contentBBox(light, w, h, 28);
box._srcW = w;
console.log("bbox", box);

await writeVariant(light, box, "logo-firmus.png");
await writeVariant(dark, { ...box, _srcW: w }, "logo-firmus-on-dark.png");

// QA composites for visual check
for (const [name, bg] of [
  ["logo-firmus.png", { r: 255, g: 255, b: 255, alpha: 1 }],
  ["logo-firmus-on-dark.png", { r: 18, g: 18, b: 22, alpha: 1 }],
]) {
  const src = path.join(outDir, name);
  const m = await sharp(src).metadata();
  await sharp({
    create: {
      width: m.width + 80,
      height: m.height + 80,
      channels: 4,
      background: bg,
    },
  })
    .composite([{ input: src, left: 40, top: 40 }])
    .png()
    .toFile(path.join(assets, `qa-${name}`));
}
console.log("done");

/**
 * Hero construct pipeline — real construction storyboard → sky-locked → MP4.
 *
 * Story: virgin jungle → clear → foundations → scaffold → rise → finish
 * Final frame: photographic hero-built.jpg pixels (NOT AI-generated).
 * Sky: locked from hero-built.jpg onto every construction keyframe.
 *
 * Usage:
 *   node scripts/build-hero-construct.mjs
 *   node scripts/build-hero-construct.mjs --stills-only
 *   node scripts/build-hero-construct.mjs --mp4-only
 *   node scripts/build-hero-construct.mjs --sky-lock-only
 */
import sharp from "sharp";
import fs from "fs";
import path from "path";
import { spawnSync } from "child_process";
import { fileURLToPath } from "url";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const ffmpeg = require("ffmpeg-static");
const ffprobe = require("@ffprobe-installer/ffprobe").path;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cursorAssets = path.join(
  process.env.USERPROFILE || process.env.HOME || "",
  ".cursor/projects/c-Users-danny-Projects-firmus-landing/assets",
);
const storyboardDir = path.join(root, "assets/construct-storyboard");
const framesDir = path.join(root, "assets/construct-frames");
const publicBrand = path.join(root, "public/brand");

const W = 1920;
const H = 1440;
/** Top fraction of frame replaced with locked sky from hero-built */
const SKY_FRAC = 0.28;
const SKY_FEATHER = 0.1; // additional blend band below sky band
const DURATION_S = 10;
const FPS = 24;
const HOLD_FIRST = 8; // frames hold on virgin
const HOLD_LAST = 16; // frames hold on photographic finale
const CROSSFADE = 10; // frames of dissolve between keyframes

const jpegOpts = {
  quality: 90,
  mozjpeg: true,
  progressive: true,
  chromaSubsampling: "4:2:0",
};

const args = new Set(process.argv.slice(2));
const stillsOnly = args.has("--stills-only");
const mp4Only = args.has("--mp4-only");
const skyLockOnly = args.has("--sky-lock-only");

/**
 * Ordered construction storyboard (AI mid-frames).
 * Final photographic still is appended separately — never AI.
 */
const STORYBOARD = [
  "stage-01-virgin-jungle.png",
  "stage-02-clearing-starts.png",
  "stage-02b-trees-cut.png",
  "stage-03-cleared-pads.png",
  "stage-04-foundations.png",
  "stage-04b-foundations-scaffold.png",
  "stage-05-scaffold-lower.png",
  "stage-06-mid-framed.png",
  "stage-06b-pools-excavated.png",
  "stage-07-main-lodge-scaffold.png",
  "stage-08-walls-partial-roofs.png",
  "stage-09-nearly-roofed.png",
  "stage-10-finishing.png",
  "stage-11-landscaping.png",
];

function resolveSource(candidates) {
  for (const c of candidates) {
    if (c && fs.existsSync(c)) return c;
  }
  return null;
}

function resolveStage(name) {
  return resolveSource([
    path.join(storyboardDir, name),
    path.join(cursorAssets, name),
  ]);
}

async function toHeroJpeg(src, dest, quality = 90) {
  await sharp(src)
    .resize(W, H, { fit: "cover", position: "centre" })
    .jpeg({ ...jpegOpts, quality })
    .withMetadata({})
    .toFile(dest);
  const st = fs.statSync(dest);
  const meta = await sharp(dest).metadata();
  console.log(
    path.basename(dest),
    `${meta.width}x${meta.height}`,
    `${(st.size / 1024 / 1024).toFixed(2)}MB`,
  );
}

/**
 * Composite locked sky from built plate onto a construction frame.
 * Replaces the upper band with exact pixels from hero-built.jpg,
 * feathered at the horizon so the join is invisible.
 */
async function skyLockFrame(framePath, builtPath, destPath) {
  const skyH = Math.round(H * SKY_FRAC);
  const featherH = Math.round(H * SKY_FEATHER);
  const bandH = skyH + featherH;

  const [builtRaw, frameRaw] = await Promise.all([
    sharp(builtPath)
      .resize(W, H, { fit: "cover" })
      .ensureAlpha()
      .raw()
      .toBuffer(),
    sharp(framePath)
      .resize(W, H, { fit: "cover" })
      .ensureAlpha()
      .raw()
      .toBuffer(),
  ]);

  const out = Buffer.from(frameRaw);
  for (let y = 0; y < bandH; y++) {
    let t = 1;
    if (y >= skyH) {
      t = 1 - (y - skyH) / featherH; // 1→0 across feather
    }
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      for (let c = 0; c < 3; c++) {
        out[i + c] = Math.round(
          builtRaw[i + c] * t + frameRaw[i + c] * (1 - t),
        );
      }
      out[i + 3] = 255;
    }
  }

  await sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .jpeg(jpegOpts)
    .toFile(destPath);
}

async function bakeStills() {
  const builtSrc = resolveSource([
    path.join(cursorAssets, "hero-built-hires.jpg"),
    path.join(publicBrand, "hero-construct-source.jpg"),
    path.join(publicBrand, "hero-built.jpg"),
    path.join(
      cursorAssets,
      "c__Users_danny_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_image-91e6a619-d27c-41b6-b2ed-b89f28258b3c.png",
    ),
  ]);
  if (!builtSrc) {
    console.error("Missing photographic built source");
    process.exit(1);
  }
  console.log("built ←", builtSrc, "(photographic original — end frame truth)");
  await toHeroJpeg(builtSrc, path.join(publicBrand, "hero-built.jpg"), 92);
  await toHeroJpeg(
    builtSrc,
    path.join(publicBrand, "hero-construct-source.jpg"),
    94,
  );

  // Empty plate = first storyboard stage (virgin jungle), sky-locked later
  const emptySrc = resolveStage(STORYBOARD[0]);
  if (emptySrc) {
    const tmp = path.join(framesDir, "_empty-tmp.jpg");
    fs.mkdirSync(framesDir, { recursive: true });
    await toHeroJpeg(emptySrc, tmp, 90);
    await skyLockFrame(
      tmp,
      path.join(publicBrand, "hero-built.jpg"),
      path.join(publicBrand, "hero-empty.jpg"),
    );
    fs.unlinkSync(tmp);
    console.log("hero-empty.jpg (virgin jungle + locked sky)");
  } else {
    console.warn("No virgin stage — keeping existing hero-empty.jpg");
  }
  console.log("stills done");
}

/**
 * Prepare ordered keyframe JPEGs: each AI stage sky-locked, then exact built.
 */
async function prepareKeyframes() {
  const built = path.join(publicBrand, "hero-built.jpg");
  if (!fs.existsSync(built)) {
    console.error("Need public/brand/hero-built.jpg");
    process.exit(1);
  }

  const lockedDir = path.join(framesDir, "keyframes");
  fs.mkdirSync(lockedDir, { recursive: true });
  for (const f of fs.readdirSync(lockedDir)) {
    if (/\.(jpg|jpeg|png)$/i.test(f)) fs.unlinkSync(path.join(lockedDir, f));
  }

  const keyPaths = [];
  let idx = 0;
  for (const name of STORYBOARD) {
    const src = resolveStage(name);
    if (!src) {
      console.warn("skip missing stage", name);
      continue;
    }
    const dest = path.join(lockedDir, `${String(idx).padStart(2, "0")}.jpg`);
    console.log(`sky-lock ${name} → ${path.basename(dest)}`);
    await skyLockFrame(src, built, dest);
    keyPaths.push(dest);
    idx++;
  }

  // LAST FRAME: exact photographic file copy — never AI-generate the finale
  const finale = path.join(lockedDir, `${String(idx).padStart(2, "0")}.jpg`);
  fs.copyFileSync(built, finale);
  keyPaths.push(finale);
  console.log(
    `finale ← byte-copy of hero-built.jpg → ${path.basename(finale)}`,
  );

  return keyPaths;
}

function lerpByte(a, b, t) {
  return Math.round(a + (b - a) * t);
}

/** Crossfade between two JPEG keyframes into dense encode frames */
async function dissolveFrames(keyPaths) {
  for (const f of fs.readdirSync(framesDir)) {
    if (/^\d{4}\.jpg$/i.test(f)) fs.unlinkSync(path.join(framesDir, f));
  }

  let outIdx = 0;
  const writeFrame = async (buf) => {
    const dest = path.join(
      framesDir,
      `${String(outIdx).padStart(4, "0")}.jpg`,
    );
    await sharp(buf, { raw: { width: W, height: H, channels: 3 } })
      .jpeg({ quality: 88, mozjpeg: true })
      .toFile(dest);
    outIdx++;
  };

  const loadRaw = async (p) =>
    sharp(p)
      .resize(W, H, { fit: "cover" })
      .removeAlpha()
      .raw()
      .toBuffer();

  for (let k = 0; k < keyPaths.length; k++) {
    const cur = await loadRaw(keyPaths[k]);
    const hold =
      k === 0 ? HOLD_FIRST : k === keyPaths.length - 1 ? HOLD_LAST : 4;

    for (let h = 0; h < hold; h++) {
      await writeFrame(cur);
    }

    if (k < keyPaths.length - 1) {
      const next = await loadRaw(keyPaths[k + 1]);
      for (let f = 1; f <= CROSSFADE; f++) {
        const t = f / (CROSSFADE + 1);
        const mixed = Buffer.alloc(W * H * 3);
        for (let i = 0; i < mixed.length; i++) {
          mixed[i] = lerpByte(cur[i], next[i], t);
        }
        await writeFrame(mixed);
      }
    }

    console.log(
      `  keyframe ${k + 1}/${keyPaths.length} → ${outIdx} encode frames so far`,
    );
  }

  return outIdx;
}

async function encodeMp4(frameCount) {
  const outMp4 = path.join(publicBrand, "hero-build.mp4");
  const pattern = path.join(framesDir, "%04d.jpg").replace(/\\/g, "/");

  // Target ~DURATION_S: set input framerate so frameCount / fps ≈ duration
  const inputFps = Math.max(12, Math.min(30, frameCount / DURATION_S));

  const ffArgs = [
    "-y",
    "-framerate",
    String(inputFps),
    "-i",
    pattern,
    "-an",
    "-c:v",
    "libx264",
    "-preset",
    "medium",
    "-crf",
    "28",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    "-vf",
    `scale=${W}:${H}:flags=lanczos,fps=${FPS}`,
    outMp4,
  ];

  console.log(
    `ffmpeg encoding ${frameCount} frames @ ~${inputFps.toFixed(1)}→${FPS}fps…`,
  );
  const res = spawnSync(ffmpeg, ffArgs, { stdio: "inherit" });
  if (res.status !== 0) {
    console.error("ffmpeg failed", res.status);
    process.exit(res.status || 1);
  }

  const probe = spawnSync(
    ffprobe,
    [
      "-v",
      "quiet",
      "-print_format",
      "json",
      "-show_format",
      "-show_streams",
      outMp4,
    ],
    { encoding: "utf8" },
  );
  const info = JSON.parse(probe.stdout);
  const st = fs.statSync(outMp4);
  console.log(
    "MP4",
    `${(st.size / 1024 / 1024).toFixed(2)}MB`,
    `duration=${Number(info.format.duration).toFixed(2)}s`,
    `${info.streams[0].width}x${info.streams[0].height}`,
    info.streams[0].codec_name,
  );
}

async function bakeMp4() {
  fs.mkdirSync(framesDir, { recursive: true });
  const keyPaths = await prepareKeyframes();
  if (keyPaths.length < 3) {
    console.error("Need at least 3 keyframes");
    process.exit(1);
  }
  console.log(`dissolving ${keyPaths.length} sky-locked keyframes…`);
  const n = await dissolveFrames(keyPaths);
  await encodeMp4(n);
}

async function main() {
  if (skyLockOnly) {
    const keys = await prepareKeyframes();
    console.log("sky-locked", keys.length, "keyframes");
    return;
  }
  if (!mp4Only) await bakeStills();
  if (!stillsOnly) await bakeMp4();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

# Hero construct — construction storyboard timelapse

Phase A on the live site is a **scroll-scrubbed construction story** in `components/Hero.tsx`.

It is **not** a soft wipe/reveal of the finished hotel, and **not** a sky color morph.

## Story

1. Virgin dense canopy
2. Clearing starts / trees cut
3. Cleared pads + dirt access
4. Foundations → scaffolding
5. Structures rising, dry pools → filling
6. Roofs, finishing, landscaping, palms growing
7. **Finale = photographic `hero-built.jpg` pixels** (never AI)

## Sky lock

Every construction keyframe has its upper band replaced with the exact sky pixels from `hero-built.jpg` (feathered at the horizon). Sky does not change across the timelapse.

## Assets

| Role | File |
|------|------|
| Empty / virgin (sky-locked) | `hero-empty.jpg` |
| Finished resort (photographic) | `hero-built.jpg` |
| Archive still | `hero-construct-source.jpg` |
| Scrub MP4 | `hero-build.mp4` |
| Source keyframes | `assets/construct-storyboard/` |

## Rebuild

```bash
node scripts/build-hero-construct.mjs              # stills + sky-lock + MP4
node scripts/build-hero-construct.mjs --stills-only
node scripts/build-hero-construct.mjs --mp4-only
node scripts/build-hero-construct.mjs --sky-lock-only
```

Requires `sharp`, `ffmpeg-static`, `@ffprobe-installer/ffprobe`.

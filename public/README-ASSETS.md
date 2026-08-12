# Hero asset brief — Section 01

Drop these files into `public/media/hero/`. Paths are declared once, in
`components/hero/hero.data.ts`; nothing else needs to change.

> **Nothing here may be AI-generated.** If an image looks rendered — plastic
> surfaces, impossible reflections, nonsensical joinery, over-symmetric rooms —
> it does not ship.

---

## Required files

| File | Format | Target | Notes |
|---|---|---|---|
| `hero-loop.mp4` | H.264, yuv420p | ≤ 4.5 MB | 1920×1080, 10–14s seamless loop |
| `hero-loop.webm` | VP9 or AV1 | ≤ 3 MB | same master, served first |
| `hero-poster.jpg` | JPEG q80 | ≤ 220 KB | 2400×1350, **frame-matched to video frame 0** |
| `hero-poster-mobile.jpg` | JPEG q80 | ≤ 120 KB | 1080×1620, portrait re-crop (different frame is fine) |
| `editorial-room.jpg` | JPEG q82 | ≤ 260 KB | 1200×1500 (4:5) |
| `decor-vase.jpg` | JPEG q80 | ≤ 60 KB | 480×600 (4:5) |
| `decor-bowl.jpg` | JPEG q80 | ≤ 60 KB | 480×600 |
| `decor-lamp.jpg` | JPEG q80 | ≤ 60 KB | 480×600 |
| `collection-ceramics.jpg` | JPEG q80 | ≤ 70 KB | 560×700 (4:5) |
| `collection-lighting.jpg` | JPEG q80 | ≤ 70 KB | 560×700 |
| `collection-mirrors.jpg` | JPEG q80 | ≤ 70 KB | 560×700 |

Next.js re-encodes the JPEGs to AVIF/WebP at request time — supply good-quality
originals and let the pipeline do the compression.

---

## Art direction — non-negotiable

**Light.** One source, natural, low. Late afternoon or early morning. Hard enough
to cast a readable shadow. Shadow is a subject in its own right: a window grille
across a floor, a plant across plaster, a bowl across a table.

**Grade.** Consistent across every file. Blacks lifted slightly (never crushed),
global saturation down ~10%, warm neutrals and greens kept honest. Mismatched
colour temperature between assets is the single clearest tell of an amateur site.

**Content.** Lived-in, not staged — a book left open, a crease in the linen, a
half-full glass. Materials must be real: oak, travertine, lime plaster, linen,
brass, stoneware. No faces in the hero; hands only, if anyone at all.

**Composition.** Generous headroom, off-centre subject, deep negative space. The
editorial image is the one shot that must survive being looked at for ten
seconds — spend the budget there.

## Video

Locked-off tripod or a slow dolly. **No** handheld, drone, whip pans or speed
ramps. Movement should come from the world (a curtain, dust in a sunbeam, a hand
placing a bowl), never from the camera. Cut so the last frame matches the first —
the loop must be invisible.

Encode:

```bash
# master → mp4
ffmpeg -i master.mov -vf scale=1920:-2 -c:v libx264 -crf 23 -preset slow \
  -pix_fmt yuv420p -movflags +faststart -an public/media/hero/hero-loop.mp4

# master → webm
ffmpeg -i master.mov -vf scale=1920:-2 -c:v libvpx-vp9 -crf 34 -b:v 0 \
  -row-mt 1 -an public/media/hero/hero-loop.webm

# frame 0 → poster (must match exactly, or the cross-fade will flash)
ffmpeg -i public/media/hero/hero-loop.mp4 -vf "select=eq(n\,0),scale=2400:-2" \
  -vframes 1 -q:v 3 public/media/hero/hero-poster.jpg
```

`-an` strips audio: the track is muted and looped, so shipping audio is dead weight.

---

## Interim sourcing

Until the brand shoot is commissioned, Pexels and Coverr both license free
commercial use. Search on **material and light**, not on product:
`linen curtain sunlight`, `travertine texture morning`, `ceramic studio hands`,
`plaster wall shadow`, `oak console warm light`. Reject anything with cool blue
daylight, glossy staging, or a stock-photo model looking at camera.

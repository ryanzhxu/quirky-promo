# Brief: gameplay clips for the ryanxu.dev portfolio card

Copy everything below the line into the Orbit session. It is self-contained —
it assumes no knowledge of the portfolio site.

---

## Task

Produce short, silent, looping **gameplay** clips of the Orbit apps, for use as
hover-preview videos on a project card at `https://ryanxu.dev`.

You are working in the Orbit repo (`/Users/ryan.xu/Developer/orbit`), which is
a pure client-side app hub — no build step, no backend, no API keys. It is
deployed at `https://playorbit.pages.dev/`. Either the local files or the
deployed site can be recorded; they are the same thing.

## What these are for, so you can make good judgement calls

On the portfolio, Orbit appears as **one card in a grid of eight projects**.
The card shows a static screenshot. When a visitor's pointer rests on the card
for 180ms, the screenshot cross-fades into a short video that loops silently
until they move away. The video sits in a **16:9 box roughly 350–400px wide** on
a desktop screen, on a **near-black background (`#100d09`)**.

Two consequences worth internalising:

- **It is small.** Anything requiring the viewer to read small text will fail.
  Big, obvious motion reads; fine detail does not.
- **It has no sound and no controls.** The clip must be legible with no audio
  and no ability to scrub or pause. It has about two seconds to communicate
  "this is a real thing you can play".

## The critical requirement

**Show the app being used. Not a title card.**

There is an existing set of promo clips at `/Users/ryan.xu/Developer/orbit-promo/out`
(`skyline.mp4`, `pulse.mp4`, etc.). **Do not reuse or adapt those.** They were
checked frame by frame at 3s, 6s, 7s, 8s and 9s: every one is a static
composed promo card — app icon, name, tagline, result grid, "Play free" button,
URL — with a slow zoom, and no gameplay at any point. They are advertisements.
They are also 1080×1920 portrait, which is the wrong shape entirely.

What is wanted instead is the screen actually doing something: a tile flipping,
a guess being submitted, a distance hint appearing, a combo counter climbing, a
chart resolving, a result card being revealed. If a still frame from the middle
of your clip looks identical to a still frame from the start, the clip has
failed.

## Deliverable 1 — required

**One file: `orbit.mp4`**

A single clip representing Orbit as a whole, since it is one card. Suggested
shape, about 5 seconds:

1. Start on the hub grid, already scrolled so several app tiles are visible.
2. Open one of the strongest daily games (Skyline, Great Circle or Ticker Tape).
3. Make one real guess and let the feedback appear.
4. End on a state that reads as a result.

Motion throughout. No dead frames at either end.

## Deliverable 2 — optional, only if quick

Eight per-app clips, same specs, named exactly:

```
orbit-vibecheck.mp4   orbit-glowup.mp4   orbit-cosmic.mp4    orbit-pulse.mp4
orbit-greatcircle.mp4 orbit-tickertape.mp4 orbit-skyline.mp4 orbit-fire.mp4
```

These are not needed for the current card and are only worth producing if
they are cheap. **`orbit.mp4` is the one that matters.** If you can only do
one thing, do that.

## Hard specifications

| Property | Requirement |
|---|---|
| Aspect ratio | **16:9 landscape**, exactly. The player box is fixed at 16:9. |
| Resolution | **1280×720**. Not larger — it renders under 400px wide. |
| Duration | **4–6 seconds** |
| Frame rate | 30fps constant |
| Container / codec | MP4, **H.264**, `-pix_fmt yuv420p`, `+faststart` |
| Audio | **None.** Strip it entirely (`-an`). Playback is muted regardless, so an audio track is pure waste. |
| File size | Target **≤400KB**, hard cap **800KB** per clip |
| Loop | Should loop without a jarring cut. First and last frames similar in composition is ideal. |

### Content rules

- **No title cards, no logos, no taglines, no "Play free" button, no URL
  watermark.** The portfolio card already shows the project name, a
  description and a link. Anything else is duplicated furniture.
- **No text overlays or captions** added in post.
- **No cursor artifacts** if avoidable; a visible pointer performing a real tap
  is fine and often helps.
- **Nothing personal on screen.** No real name, email, avatar, or any real
  data. Orbit stores streaks in localStorage — clear it first so the recording
  does not show a personal streak history.
- **Do not record `apps/glowup` for the required clip.** It requests camera
  access and would put a real face on a public portfolio. It is explicitly
  excluded. (If you produce the optional per-app set, skip it there too, or
  record only its non-camera intro screen.)
- Dark UI preferred — it sits on a near-black page.

### Suggested encode

```bash
ffmpeg -i raw-recording.mov \
  -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,fps=30" \
  -c:v libx264 -profile:v main -pix_fmt yuv420p \
  -crf 30 -preset slow -movflags +faststart \
  -an -t 5 \
  orbit.mp4
```

Raise `-crf` toward 34 if a clip exceeds the size cap; these are small,
short and silent, so aggressive compression is barely visible at playback size.

## Where to put them

```
/Users/ryan.xu/Developer/orbit-promo/portfolio/
```

Create that directory. Do not overwrite anything in `out/` — those are the
existing social promo clips and remain useful for their own purpose.

## Self-check before reporting done

Verify each file and report the actual numbers, not assumptions:

```bash
for f in /Users/ryan.xu/Developer/orbit-promo/portfolio/*.mp4; do
  ffprobe -v error -select_streams v:0 \
    -show_entries stream=width,height,r_frame_rate,codec_name,pix_fmt \
    -show_entries format=duration,size -of default=noprint_wrappers=1 "$f"
  ffprobe -v error -select_streams a -show_entries stream=codec_name -of csv=p=0 "$f" \
    && echo "FAIL: $f still has an audio track"
done
```

Confirm for each clip:

- [ ] 1280×720, 16:9
- [ ] 4–6 seconds
- [ ] H.264, yuv420p
- [ ] no audio stream at all
- [ ] under 800KB (ideally under 400KB)
- [ ] **frames at 25%, 50% and 75% of the duration are visibly different from
      the first frame** — extract them and look, do not assume
- [ ] no logo, tagline, URL or personal data visible in any of those frames

Report the per-file dimensions, duration and byte size in your summary. If a
clip could not be made to show real motion, say so plainly rather than
substituting a static shot.

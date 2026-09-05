# START HERE — Orbit → Threads handoff

This folder is a **self-contained package** for drafting Threads posts about Orbit
(a network of free daily browser games at https://playorbit.pages.dev).

## ⛔ Hard rule — DRAFT ONLY

**Do NOT publish or schedule anything without the owner's explicit approval of each
post.** Your job is to load this data, create drafts, and present them for review.
Publishing happens only after the owner says "approved — publish this one." Never
batch-approve, never auto-schedule, never treat prior approval as blanket approval.

## What's in this folder

```
threads-handoff/
├── START-HERE.md      ← you are here
├── posts.json         ← the source of truth: 9 posts, each paired with its clip
├── THREADS-POSTS.md   ← human-readable version + strategy, schedule, keywords
└── clips/             ← one video per post, named by post id
    ├── hub.mp4          greatcircle.mp4   skyline.mp4
    ├── tickertape.mp4   cosmic.mp4        pulse.mp4
    └── fire.mp4         vibecheck.mp4     glowup.mp4
```

## The pairing (post ↔ clip)

Every post in `posts.json` has a `clip` field with the **exact** file to attach.
The clip is named after the post `id`, so there is no ambiguity:

| Post (id) | Attach this clip |
|-----------|------------------|
| hub | `clips/hub.mp4` |
| greatcircle | `clips/greatcircle.mp4` |
| skyline | `clips/skyline.mp4` |
| tickertape | `clips/tickertape.mp4` |
| cosmic | `clips/cosmic.mp4` |
| pulse | `clips/pulse.mp4` |
| fire | `clips/fire.mp4` |
| vibecheck | `clips/vibecheck.mp4` |
| glowup | `clips/glowup.mp4` |

Use `posts.json` as the machine input; use `THREADS-POSTS.md` for context, the
2-week schedule, and keyword/topic-tag guidance.

## How each post must be composed (Threads rules)

- **Body** = the `body` field verbatim (already includes the inline link and the
  closing question). Under 500 characters. Do not strip the question — it is the
  main reach driver on Threads.
- **Topic tag** = the `topicTag` field. **Exactly one** per post (Threads allows one).
- **Clip** = the `clip` field (see video note below).
- After the owner posts, they should **reply to comments within the first hour** —
  remind them; reply velocity is the top Threads ranking signal.

## Video attachment (important — read before promising video)

Threads' API attaches video by **public URL**, not local file, and this handoff's
clips are local. Two paths:

1. **Text-only now (works today):** every `body` is written to stand alone without
   a clip. Draft and (after approval) publish as plain text. The owner can attach
   the matching `clips/<id>.mp4` by hand in the Threads app if they want video.
2. **Automated video (needs setup):** host each clip at a public URL first (e.g.
   the owner can host them on the Orbit site under `/promo/`), then publish as a
   VIDEO container: `POST /me/threads` with `media_type=VIDEO&video_url=<url>&text=<body>`
   → poll `GET /{creation_id}?fields=status` until `FINISHED` → `POST /me/threads_publish`
   with `creation_id`. Confirm the public URLs with the owner before using this path.

## Your workflow

1. Read `posts.json`.
2. Create one draft per post (body + single topic tag; note the paired clip).
3. Present all drafts to the owner for review — show body, topic tag, and clip.
4. Wait for explicit per-post approval.
5. Only then publish/schedule the approved posts. Space them out (see the schedule
   in `THREADS-POSTS.md`); do not fire all nine at once.

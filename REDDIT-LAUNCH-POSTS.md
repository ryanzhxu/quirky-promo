# Quirky — Reddit launch posts

Paste-ready drafts. **You post these by hand — never automated.** Self-promo bots get
shadowbanned, and on Reddit that is usually permanent and silent.

Rewritten 2026-08-24 for Quirky / quirky.gg. The previous Orbit version, with dead links,
is preserved at `REDDIT-LAUNCH-POSTS-orbit-backup.md`.

---

## Read this before posting anything

Reddit punishes what Threads tolerates. The differences that matter:

- **Longer is better.** A three-line post reads as an ad. Reddit expects context and will
  downvote something written for a feed.
- **The title does most of the work** and cannot be edited afterwards. Body text can.
- **Lead with the thing you made, not the reason you want them to click.** No CTAs, no
  "check it out", no emoji-heavy formatting.
- **One sub at a time, a day apart.** Simultaneous posting across subs is the most
  reliable way to get flagged as spam.
- **Answer every comment for the first few hours.** Same as Threads, higher stakes — an
  unanswered self-promo post reads as drive-by.

### The SPARK rules
- **S**ubreddit — go narrow. Never r/all.
- **P**re-presence — comment and vote genuinely for a few days *before* you post.
- **A**uthentic — lead with the experience. Share your own result.
- **R**eciprocity — reply to every comment, fast.
- **K**arma/timing — weekday mornings US-Eastern. Read the sub's rules first; some allow
  self-promo only inside a weekly thread.

**Start here:** r/WebGames · r/playmygame · r/dailygames · r/InternetIsBeautiful · r/onlinegames
Niche subs below are for genuine participation — only post if a rule or weekly thread allows it.

---

### r/WebGames or r/dailygames — the hub

**Title:** I got tired of quitting big games, so I made eight small ones that share a single streak

**Body:**
Wordle broke my brain in the good way — the one-a-day format is the only thing I've stuck
with in years. So I built a handful of small daily things and tied them together with one
shared streak, on the theory that a streak you can feed from several directions is harder
to drop than a streak that dies the first day you skip.

Eight so far: guess an airport from distance and bearing, guess a city from its skyline,
guess a company from its price chart, a natal chart and daily reading, a one-tap rhythm
game, a retirement calculator, a personality quiz, and a selfie reader.

Everything runs client-side. No signup, no downloads, no ads wall. The astrology and
selfie ones never send anything to a server at all, which was the whole reason I built
them that way.

Genuinely curious which one people find most addictive — my own answer surprised me
(the rhythm one, and I don't normally like rhythm games).

https://quirky.gg

---

### r/aviation or r/flying — Great Circle

**Title:** Daily "guess the airport" game where your only clues are great-circle distance and a compass bearing

**Body:**
Each day there's a mystery major airport. Every guess returns the great-circle distance
and the initial bearing to the target, and a 3D globe rotates to show where you guessed.
Six attempts.

The bearing is what makes it interesting — distance alone gives you a sphere of
candidates, but distance plus bearing collapses it fast if you know your geography. The
hard ones are airports where the obvious IATA guess is a thousand miles from where you
assume.

Today's took me four, which I'm not proud of.

Free, no signup: https://quirky.gg/apps/greatcircle/

---

### r/geography or r/geoguessr — Skyline

**Title:** Daily "name the city from its skyline silhouette" — distance and direction hints after each miss

**Body:**
Silhouette only. No colour, no labels. Each wrong guess gives you the distance and
direction from your guess to the answer, so it plays a bit like Geoguessr's
wrong-continent moment compressed into six tries.

The interesting failure mode is that the famous skylines are easy and the mid-size cities
are brutal — I can spot a handful instantly and then get completely lost on somewhere I
should know.

Today took me three. https://quirky.gg/apps/skyline/

---

### r/investing or r/stocks — Ticker Tape

**Title:** Guess the company from an anonymised price chart — a clue unlocks after each miss

**Body:**
You get a price chart with the axes stripped, and six guesses. Each miss unlocks one clue
in order: sector, then market cap, then HQ country, then first letter.

**Data is historical and approximate and this is purely a game — not advice, not a signal,
not a screener.** Flagging that plainly because it belongs in a sub like this.

What surprised me building it is how recognisable some charts are once you have seen them
a few times. Certain shapes are unmistakable.

https://quirky.gg/apps/tickertape/

Happy to take feedback on the clue ordering — I am not sure sector should be first.

---

### r/astrology — Cosmic

**Title:** Built a natal chart and daily reading tool that runs entirely on your device — nothing is uploaded

**Body:**
The thing that always put me off astrology apps is handing over an exact birth time and
location to a server. So this one computes everything locally in the browser. Your birth
data never leaves the device and there is no account.

It gives you the big three plus a reading that changes daily, in a fairly plain layout.

I am not going to pretend to be an expert — I built the computation, not the
interpretation — and I would genuinely value feedback from people who actually read charts
on whether the outputs are sensible.

https://quirky.gg/apps/cosmic/

---

### r/InternetIsBeautiful — the hub

**High bar, strict mods. Only post here if it genuinely feels novel, and read the rules first.**

**Title:** A set of free daily browser games — airports, skylines, stock charts, star charts — sharing one streak

**Body:**
Everything runs client-side. No signup, no downloads, no ad wall. New puzzles daily, and a
single streak spans all of them rather than each keeping its own.

The privacy-sensitive ones — natal chart, selfie reader — do all their computation in the
browser and never transmit anything.

https://quirky.gg

---

## Clips

Attach the mp4 directly when the sub allows video. Reddit wants an upload, not a link.

Local: `~/Developer/orbit-promo/threads-handoff/clips/<name>.mp4`
Public: `https://quirky.gg/promo/<name>.mp4`

`hub` · `greatcircle` · `skyline` · `tickertape` · `cosmic` · `pulse` · `fire` ·
`vibecheck` · `glowup`

All 1080×1350 (4:5), 4–12 seconds. A 9:16 set for Reels and Shorts is at
`https://quirky.gg/promo/vertical/<name>_916.mp4`.

---

## Checklist

- [ ] Account has age and karma. A fresh account posting a link is removed on sight.
- [ ] Read the sub's rules. Find the weekly self-promo thread if there is one.
- [ ] Spent a few days commenting in the sub already.
- [ ] Posting to ONE sub. Next one tomorrow at the earliest.
- [ ] Included your own honest result, including when it was bad.
- [ ] Free for the next few hours to reply to every comment.
- [ ] If one post gets real traction, that is the one worth gently crossposting.

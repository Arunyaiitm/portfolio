# DESIGN.md — the brief this site is held to

## Concept
**The portfolio as a case file.** My research argues that people and LLMs are
unreliable narrators of themselves — that behavioral traces outrank self-reports.
A portfolio is the purest self-report there is. So this site puts its own claims
on trial: every flattering statement can be flipped into red-lined, evidence-backed
corrections, and every section is framed as an exhibit a recruiter can cross-examine.

## Feeling at 10 seconds
"This person's research idea is so load-bearing that even their website runs on it —
and they clearly built this themselves."

## Palette (named, hex)
- `paper`   #F9F8F3 — warm archival white, the page stock
- `ink`     #181E33 — indigo ink, primary text
- `marker`  #FFE14D — highlighter yellow, evidence emphasis
- `cobalt`  #2447CE — annotation blue, links + citations
- `redline` #C93B2D — editorial red, strikethroughs only (spent sparingly)
- `night`   #131829 — the dark "instrument" section, where data lives

## Type
- Display: **Newsreader** (optical serif with true italics — reads like marked-up manuscript)
- Body: **Spline Sans** (quiet, humanist, stays out of the way)
- Data/labels: **Spline Sans Mono** (chain-of-custody, HUDs, tickers)

## Signature element
The **Self-report / Behavioral record toggle**: flipping it red-lines the hero
deposition and inserts evidence citations. One bold idea; everything else stays
disciplined so the signature carries.

## Motion rules
- One orchestrated moment: the hero deposition staggers in on load.
- Scroll reveals are subtle (16px rise, once).
- The trace ticker and org graph provide ambient life; nothing else moves for decoration.
- `prefers-reduced-motion` collapses all of it to static.

## Quality floor
Responsive to 360px · visible keyboard focus · reduced motion respected ·
Lighthouse 95+ · no layout shift from fonts (swap + metric fallbacks).

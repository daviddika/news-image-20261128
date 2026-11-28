# The World in One Image — 28 November 2026

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/daviddika/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/daviddika/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

Entry for the make.fun bounty **news-image-20261128** — "Sum up 28 November's
world news in one image" ($100).

**Entrant:** Mahardika (@dika-david)

## Design

A newspaper-front-page editorial infographic, 1024×1024, in a newsprint
palette (cream paper, black ink, one red accent). The masthead names the date
**28 NOVEMBER 2026**; the lead covers Russia's record drone claim and
Ukraine's civilian toll, with four medium stories below it (Myanmar
airstrikes killing ~30, the MSF deaths in Gaza, Germany's record €556bn
budget, US Q3 growth of 4.3%). A three-column "World in Brief" grid carries
the other 45 stories — 50 verified stories in total across 7 regions
(North America, Europe, Middle East, Asia-Pacific, Africa, Latin America,
Global/Tech), each with a region tag, a one-line summary, its source, and a
confidence marker (● HIGH / ◐ MEDIUM). Claims are worded as claims
(Russia's drone figure and the IRGC mine claim are labelled unverified; the
Afghan blast toll is given as the 7–10 range the wires disagree on). All
graphics are drawn in code (inline SVG/CSS) — no photographs or copied
artwork.

## Files

- `entry.png` — the rendered entry image (1024×1024, ≤1 MiB)
- `src/frontpage.html` — the front-page source (single self-contained HTML file)
- `main.ts` — validates `entry.png` (PNG magic, ≤1 MiB, ≤1024×1024, IEND
  trailer) and copies it to `$MAKEFUN_OUTPUT_DIR/entry.png` (default
  `/output/entry.png`). Node 22, standard library only, no network.
- `NOTES.md` — evidence trail: all 50 stories with region, field, source and
  confidence, plus the date-verification note
- `LICENSE` — MIT
- `.makefun/owner.json` — entrant wallet

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# OK: entry.png 1024x1024, <bytes> bytes -> out/entry.png
```

Run it twice and the two outputs are byte-identical (the program copies the
shipped image; nothing is generated at run time).

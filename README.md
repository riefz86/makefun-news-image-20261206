[![make.fun](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/riefz86/makefun-news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/riefz86/makefun-news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

# news-image-20261206 — Sunday, 6 December 2026 in one image

A newspaper front page that sums up the world's news of Sunday 6 December
2026: a tunnel fire that kills 26 in Fujian, China; a US F-16 down near the
Strait of Hormuz with its pilot saved by a drone boat; Trump naming Mike
Waltz White House press secretary; the Fort Hood shooter executed by firing
squad; Russia striking Kyiv for a fifth day; Houthi missiles hitting a Saudi
port; and storms flooding tent camps in Gaza.

## How it works

`main.ts` (Node 22) copies the poster `entry.png` — drawn from the day's
verified news — to `/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR`). The run
is fully deterministic: both runs write the same bytes, with no network.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Sources

AP, Reuters, The Wall Street Journal, USA TODAY — 6 December 2026 news cycle.

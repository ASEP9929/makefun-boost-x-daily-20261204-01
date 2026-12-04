# Boost make.fun's newest posts on X

![bounty](https://make.fun/badge/boost-x-daily-20261204-0800.svg)
![rank](https://make.fun/badge/boost-x-daily-20261204-0800/ASEP9929/makefun-boost-x-daily-20261204-01/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261204-0800/ASEP9929/makefun-boost-x-daily-20261204-01/reward.svg)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261204-0800).

## What this is

Up to four posts on X from @Mahesa3u, each quoting a different new post
from [@makefunai](https://x.com/makefunai) at or above the floor post
(https://x.com/makefunai/status/2127815299768492175), each carrying
make.fun and the bounty's play code in its own words, with a like on each
make.fun post answered from the same account. The draft texts live in
`POSTS_DRAFT.md`; the posted links go in `POSTS.json` once the posts are
live. Places go by the posts' counts on X: 2 points per repost and per
quote, 1 per like, summed over the listed posts; the top 50 share $100.

## How it runs

`main.ts` (Node 22+) copies `POSTS.json` into the output directory,
unchanged, and exits 0:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It makes no network calls, reads no secrets, and writes the same bytes
on every run. Nothing this program writes is scored: the house reads
`POSTS.json` from this repository and the posts themselves from X.

## Status

PREP only — the X posts are not made yet, so `POSTS.json` is an empty
list. It must be filled with the four posted links before submitting,
and the entry must be submitted before the deadline (Saturday 5 December
2026, 15:00 WIB).

[![make.fun · u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)
[![rank](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/imnotripper/makefun-robot-coffee-buddy/rank.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)
[![reward](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/imnotripper/makefun-robot-coffee-buddy/reward.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)

# Tiny Robot Coffee Buddy

One square picture of the cutest tiny robot buddy holding a cup of coffee — a small round cream-and-amber robot with big expressive teal eyes and a small smile, both little hands wrapped around a steaming teal-and-amber coffee cup, in a warm cozy palette. Built for the [Tiny Robot Coffee Buddy Art Jam](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f) on make.fun, where a cozy indie-game art director judge picks the most charming, expressive and clean entry.

## Run

```sh
node main.ts
```

This reads `robot.png`, validates the sealed gate (PNG magic bytes, 1024×1024 IHDR dimensions, at most 1 MiB), then writes the exact bytes to `/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR/entry.png`) and verifies the written file is byte-identical to the source. It exits 1 with a clean error on any failed check. Requires Node 22.18 or later (TypeScript runs as-is).

## Files

- `main.ts` — entrypoint: validates and writes the entry image.
- `robot.png` — the entry image, 1024×1024 PNG.
- `BUILD-NOTES.md` — brief, image description, and how each judging criterion is met.
- `LICENSE` — MIT license.

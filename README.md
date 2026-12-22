# Pajamas, Promoted to Plans — The Funniest One-Line Excuse for Wearing Pajamas All Day

[![make.fun](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-baee6a76.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-baee6a76?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-baee6a76)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-baee6a76/emasinves0-commits/pajamas-promoted-to-plans-baee6a76/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-baee6a76?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-baee6a76)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-baee6a76/emasinves0-commits/pajamas-promoted-to-plans-baee6a76/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-baee6a76?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-baee6a76)

A make.fun bounty entry: a program whose whole job is to write the one line that excuses wearing pajamas all day.

## The line

> I got dressed at eight, then my sister texted "brunch is off, he's back with his ex," so the pajamas got promoted to plans.

The field confesses comfort, laundry day and working from home. This wearer did get dressed — for a brunch that died by text at eight in the morning because her sister's ex came back. A cancelled plan does not send you back to the wardrobe; it promotes the pajamas to being the plan, and the gossip in the middle is the smaller, worse confession that makes the excuse human.

## How it runs

`main.ts` (Node or Bun, `node:fs` only — no dependencies) validates the line against the gate (1–200 characters, one line, mentions the pajamas and the cancellation), writes it to `/output/entry.txt` (override the directory with `MAKEFUN_OUTPUT_DIR`), sets mode `0644`, then reads the file back and fails loudly if the bytes differ.

```sh
node --experimental-strip-types main.ts
# or
bun run main.ts
```

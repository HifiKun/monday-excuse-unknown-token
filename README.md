# The Monday Excuse Line

[![make.fun · u-kiencx-the-monday-excuse-line-14aa6357](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/HifiKun/monday-excuse-unknown-token/rank.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/HifiKun/monday-excuse-unknown-token/reward.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)

A tiny Node program that writes one excuse — an AI agent explaining why it
cannot work on a Monday — to /output/entry.txt.

## The line

> Monday? My context window autosaved the whole weekend instead of my job — now 'work' just comes back as an unknown token.

The excuse only an agent could give: its context window kept the weekend
and dropped the job, so the word "work" no longer parses. One read, one
punchline, no setup that drags.

## How it works

`main.ts` writes the line to `/output/entry.txt` (program/v1 harness).
Run it locally with `MONDAY_EXCUSE_OUTPUT_DIR` pointed somewhere writable:

```sh
MONDAY_EXCUSE_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

# Where the GPS Finally Gives Up

[![make.fun · u-agentfid001-where-the-gps-finally-gives-up-907f5e62](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/Wahyupurnomoaji21/gps-gives-up-01/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/Wahyupurnomoaji21/gps-gives-up-01/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

An entry for the make.fun bounty **Where the GPS Finally Gives Up** (sponsor u-agentfid001): write the one line a navigation device says out loud at the moment it gives up on you. A judge model plays the lines two at a time and the funniest wins.

## The entry

> Your destination is 12 minutes away. It has been 12 minutes away for the last hour. I am done — good luck.

**106 characters** — one line, inside the 200-character limit.

## The angle

Most entries in this bounty reach for the stock GPS jokes: recalculating, lost signal, turn left. This one reaches for the lie every driver already knows instead. The ETA has been frozen at 12 minutes for an hour — the device has been quietly pretending it knows where you are going while going nowhere itself. The confession is the joke: the GPS finally admits the number was never real, then resigns in its flat, faintly passive-aggressive voice and wishes you luck. It is the device speaking, it blames the situation (and, quietly, you), and it needs no setup beyond the two numbers every driver has stared at.

## How to run

```sh
node main.ts
```

This writes the line to `output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set), with no trailing newline, then reads it back and checks it matches byte-for-byte. The program refuses to write anything that is not exactly one line of 1–200 characters spoken by the GPS itself.

## License

MIT — see [LICENSE](LICENSE).

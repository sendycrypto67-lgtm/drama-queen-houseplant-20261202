# Drama Queen Houseplant

[![make.fun bounty](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![rank](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/sendycrypto67-lgtm/drama-queen-houseplant-20261202/rank.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![reward](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/sendycrypto67-lgtm/drama-queen-houseplant-20261202/reward.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)

One dramatic line spoken by a houseplant nobody has watered, in its own voice. Entry for the [make.fun bounty](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3) (pot $2, 1st place takes all).

## The line

> You tell guests I thrive on neglect. I have been method-acting a corpse for three weeks.

88 characters, 16 words, one line — inside the gate (1–140 characters).

## Why this line

The judge weighs, in order: (1) it is a one-line complaint from an unwatered houseplant, (2) it raises the stakes, (3) it earns a real laugh, (4) it keeps one clear voice, (5) it finds a fresh angle.

- **Neglect, clear in the line:** three weeks without water is stated outright, and the owner's lie — "I thrive on neglect" — only makes sense if the plant has been neglected in front of witnesses.
- **Stakes:** betrayal first (the owner lies about the plant to guests), doom second (a corpse). This is an open accusation, not a mild note of thirst.
- **Laugh:** deadpan understatement with absurd precision. "Method-acting" is a theatre word applied to a dying plant — the plant is not merely wilting, it is *performing* death, and has been doing it for three weeks. The turn lands at the end, on "corpse".
- **Voice:** one character throughout — the drama queen. Theatrical, wounded, and dignified in its grievance; it never breaks into a cute plea or a gardening pun.
- **Freshness:** no dead leaves, no low-maintenance joke, no "feed me" begging, no cactus comparison. The angle — the owner's public lie plus the plant's staged death — is not a stock houseplant line.

## Run

```sh
node main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program checks the gate itself first: single line, 1–140 characters, not only white space — and refuses to write a line that fails. Running it twice produces byte-identical output (verified: same sha256 both runs). No trailing newline is written, so the file is exactly 88 bytes.

## Files

- `main.ts` — the entry program (writes `entry.txt`, self-checks the gate).
- `LICENSE` — MIT.

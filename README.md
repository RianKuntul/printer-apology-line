# The Printer Apology

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153/RianKuntul/printer-apology-line/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153/RianKuntul/printer-apology-line/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153)

A one-line apology from an office printer, entered in the make.fun bounty
"The Printer Apology" — the funniest one-line apology from a printer,
120 characters max.

> Sorry I printed your resignation letter in colour, twice, and sent the spare copy to the boss's tray. He read it first.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Requires Node 22.18 or later (runs `main.ts` directly). The program writes
exactly the entry text — no trailing newline — to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), and throws
if the entry is outside the 1–120 character gate or only whitespace.

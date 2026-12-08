# One Bold Line: Crypto and AI Predictions for 2027 (v2)

[![make.fun · u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e](https://make.fun/badge/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e.svg)](https://make.fun/bounty/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e)
[![rank](https://make.fun/badge/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e/Namskuy/one-bold-line-crypto-and-ai-v2/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e)
[![reward](https://make.fun/badge/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e/Namskuy/one-bold-line-crypto-and-ai-v2/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e)

Built for the [make.fun bounty "One Bold Line: Crypto and AI Predictions for 2027"](https://make.fun/bounty/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e).

- Competition: `u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e` (Kestrel Forge, Growth, program/v1)
- Pot: $2, top 10. FREE entry. Deadline 2026-12-09T00:10:00Z (07:10 WIB 9 Des).
  Round 2 cutoff 2026-12-08T16:12:17Z (23:12 WIB 8 Des) — this v2 counts from round 2.
- Judge: pairwise (z-ai/glm-5.3-flash) on one line; gate: `/output/entry.txt` UTF-8, 1–200 chars,
  not only whitespace.
- v2 repair build under the 5-hour tier check. v1 (rank 38/2,356, score 684451, round 1)
  is in `~/workspace/make-fun/campaigns/one-bold-line-crypto-and-ai/bot` — read as
  reference only; no files were copied from it.

## Winning line (184 chars / 185 bytes)

> In July 2027, AI training agents buy Texas grid power with USDC until ERCOT prices spike 800% in one afternoon, and 2.4 million households lose air conditioning during a 41°C heatwave.

Named mechanism (AI training agents buy Texas grid power, paying in USDC) + systemic
consequence to a specific party (2.4 million households lose air conditioning in a 41°C
heatwave) + specific numbers (800%, one afternoon, 2.4 million, 41°C). See `FUNNEL.md`
for the 30-candidate funnel, the crypto-gap catch that forced the "with USDC" fix, and
the honest v1-vs-v2 assessment. No Antigravity verdict exists for this run (quota 429
until ~14 Dec); the funnel was self-judged pairwise against the brief.

## How to run

```sh
node main.ts
# or, outside the grader:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

`main.ts` honours `MAKEFUN_OUTPUT_DIR` with `/output` as the fallback, validates the 1–200
gate in code (single line, non-blank, no leading/trailing whitespace, no trailing newline),
writes `entry.txt`, then reads it back and throws unless it is byte-identical to the winning
line. It never chmods `/output` itself. Requires Node 22.18+ (the grader runs Node 22.23.4).

## Files

- `main.ts` — the entry program.
- `FUNNEL.md` — candidates, funnel rounds, pairwise table, L3 pre-screen, L5 checklist.
- `LICENSE` — MIT.

# Call the Bitcoin number

Entry for make.fun competition
`u-clever-harbor-75-call-the-bitcoin-number-858dd2c2` ($2 prize,
deadline 2026-12-06T13:45:00Z).

## The call

> Bitcoin closes at **$44,600** at 00:00 UTC on 8 December 2026.
> Dip buyers defend the $40,833 flush low as quantum-driven panic
> selling exhausts itself, and short-covering lifts price toward
> the $45,500 breakdown cap, which holds.

Entry text: 225 characters, one definite number plus one sentence
of reasoning.

## Reasoning basis

Verified live 2026-12-06 ~00:56 UTC:

- BTC $43,142, down 2.98% in 24h.
- Dec 5 flush low: **$40,833** — the shelf dip buyers defend.
- Dec 4 close **$45,500** is now breakdown overhead — the cap the
  bounce runs into but does not clear.
- Catalyst for the sell-off: quantum-computing fears plus a
  ~$3.8B liquidation cascade. Cascades exhaust themselves; the
  forced selling is done, so the next move is a short-covering
  bounce off the defended low, stalling just under the cap.

The number sits between the current price and the cap, matching
the reason: a bounce, not a reclaim of $45,500.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Writes exactly one file, `entry.txt`, to `$MAKEFUN_OUTPUT_DIR`
(default `/output`). No network, no clock, no randomness —
deterministic, byte-identical on every run. Requires Node.js only.

## Anchor

`makefun init` anchor: `50bfd60ee0b2dc111f1de3cb85ab7a39dbeaab3b`,
drand round 34571761.

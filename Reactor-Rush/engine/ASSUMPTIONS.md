# Engine assumptions — what is sourced, what is interpreted, what is invented

**Evidence status:** the reference PDF (`pokerstars.it/.../Reactoonz 2.pdf`) named in `CLAUDE_TASKS.md`
could **not** be fetched (host not on the session's network allowlist). The rules below come from two public
secondary descriptions (casinos.com and slotcatalog.com review pages). Neither gives a paytable.
Nothing in this folder reproduces, or claims to reproduce, the original probabilities, reel weights or RTP.

Legend: **S** = stated by a source · **I** = interpretation of a source · **O** = original to this project.

| Area | Implemented rule | Status |
|---|---|---|
| Grid | 7x7, gravity cascades until no win | S |
| Clusters | orthogonal groups of one symbol, minimum 5 | I (slotcatalog says 5, casinos.com says 3 — conflict) |
| Wild sharing | each wild is claimed by at most one paid cluster; types served best to worst | O |
| Paytable | 8 symbols x cluster sizes 5..15+ (`PAYTABLE`) | S (Austrian published rules, 2025-02-20) |
| Symbol weights | skewed toward low symbols; while a Gargantoon is active the refill favours high symbols (`gargSymbolWeights`) | **O** |
| Uncharged Wild | 0–4 at spin start, 13.8 % chance of one more after each cascade (calibrated to RTP 96.20 %); blocks clusters; a winning cluster touching it makes it Electric | S (behaviour) / O (rates) |
| Fluctometer | one one-eyed (low) symbol type fluctuates every spin; each winning cluster of it leaves one Electric Wild in a refilled position; each fluctuating symbol removed charges it; 11 charges = 1..3 Electric Wilds; off once a Gargantoon appears | S (11 charges, 1–3 wilds, wild per win, off with Gargantoon) / I (charge per symbol, wild position) |
| Electric Wild | substitutes; when part of a win it zaps one random symbol type on the grid (all instances vanish, unpaid) and is consumed | I (sources say "destroys all instances of the symbol it zaps") |
| Quantumeter | +1 per symbol removed by a zap or by a pair explosion; cumulative within the round (keeps charging after Energoons), resets at the next spin; levels at 55 / 85 / 110 / 135, each released once | S (levels, charging, keeps charging) / I (levels 1 and 2 released in order on a jump; 110+ releases only the Gargantoon) |
| Level 1 | four 1x1 Energoon Wilds at random cells; meter keeps its charge | S |
| Level 2 | one 2x2 Energoon Wild; meter keeps its charge | S |
| Level 3 | one 3x3 Gargantoon; disables Quantumeter and Fluctometer | S |
| Level 4 | as level 3, and every later win of the round pays x2, one x2 per cluster | S ("x2 on all wins, including Gargantoon wins"; "only one x2 per cluster") |
| Gargantoon splitting | 3x3 hit by a win -> two 2x2; 2x2 hit -> nine 1x1; 1x1 hit -> removed. New pieces land at random positions | S (counts) / O (positions) |
| Block physics | 3x3 / 2x2 blocks are anchored; symbols fall and refill within each vertical segment | O |
| Pair Explosion | after cascades and Quantumeter, with >=2 Electric Wilds: adjacent pair wipes every regular symbol; non-adjacent pair wipes regular symbols inside their bounding rectangle; the pair is consumed; repeats | S (behaviour) / I (bounding rectangle) |
| Activation order | cascades -> Fluctometer (inside the cascade step) -> Quantumeter -> Pair Explosion -> cascades again | I (neither source numbers the order) |
| Max win | 5083 x bet, round stops at the cap | S |
| RTP reference | 96.20 % | S (one source says operators often run 94.2 %) |

## Known deviations from the reference, measured (V5.2, 8M rounds)
* V5.3: RTP 95.09 % (95 % CI 93.68–96.50 %) vs reference 96.20 %; per-round SD 20.3; highest win 3 011.5x in 8M rounds (cap 5 083x not reached). Gargantoon-phase refill weights (`gargSymbolWeights`, own parameter) concentrate the return in Gargantoon rounds.

## Older notes (V5.0)
* **Volatility is far lower.** Highest win in 6M validated rounds was ~278 x bet; the reference max is 5083 x.
* Feature frequencies (Gargantoon in ~1 % of rounds, level 1 in ~3 %) are tuned, not original.
* `payScale` (1.2258) is a single global factor calibrated on seed 111 (4M rounds) and validated on other seeds.

## Questions only the PDF can answer (please upload it or paste its tables)
1. Real paytable (cluster size x symbol) and whether the minimum cluster is 3 or 5.
2. Fluctometer threshold and how many wilds each charge awards.
3. Whether Electric Wilds are consumed when part of a win, and what a zap targets.
4. Whether the Quantumeter carries over between spins, and whether levels 1/2 reset it.
5. Whether Gargantoon x2 is per piece or per win, and where split pieces land.

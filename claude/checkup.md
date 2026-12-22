# Checkup results

Procedure: root `claude/checkup.md`. Bench: `node suite/claude/bench.js diet` (headless Edge; shared by all Big apps). Save checks: `node suite/claude/check-unreadable.js`, `node suite/claude/check-bad-shape.js`. Sync: `node claude/kit/mobile/tools/sync-sim.js diet/sync.js`. Phone check: `node claude/kit/mobile/tools/app-check.js diet --gate`.

## Baseline (2026-12-21, v0.55.0; last run 2026-12-16, v0.48.0)
| Number | Value | Last run |
|---|---|---|
| Total size (no .git) | 354 KB: index.html 172, claude 99 | 206 KB |
| index.html | 172 KB, 1,458 lines | 135 KB, 1,182 lines |
| Inline script syntax | OK (node --check) | OK |
| Named functions with no callers | 0 of 209 | 0 |
| Shared files vs kit masters | sync, feedback, guard, net identical | identical |
| Empty catch blocks | 18 (index.html 6, shared files 12) | 15 |
| Network calls without their own timeout | 0 of its own (food lookup has one); net.js falls back after 1.5 s | 2 (sync) |
| Unreferenced files | none | none |
| TODO/FIXME, console.log, debugger | 0 / 0 / 0 | 0 / 0 / 0 |
| Start-up errors and warnings | 0 (5 opens) | 0 |
| Cold first paint / load (ms) | 668 / 407 | 1,148 to 2,868 / 1,104 to 2,722 (busy machine) |
| Warm first paint / load, avg (ms) | 154 (worst 244) / 69 (worst 78) | 123 to 286 (worst 568) / 99 to 201 (worst 343) |
| R() redraw avg / p99 / worst (ms, 300 calls, bench seed data) | 0.11 / 0.80 / 1.10 | 0.12 to 0.14 / 0.7 to 1.0 / 1.0 to 2.1 |
| R() with a real day, 31 foods, CPU 4x slower (`check-small.js --bench`, 60 calls) | 68.0 avg, median 64.1, 90th 88.4, worst 125.3 | 15.7 avg on the PC at normal speed (other method) |
| JS heap | 1.6 MB | 1.5 MB |
| DOM nodes after 60 redraws | 2,542 | 2,537 |
| app-check (CPU 4x slower) | PASS (sees only the first-run quiz) | PASS |
| check-lookup / check-nutrients / check-small / check-suggest | all ALL PASS | new |
| check-unreadable / check-bad-shape | PASS 7 of 7 / PASS 48 of 48 (all apps) | PASS |

Speed measured on the PC in headless Edge with the app's seed data, not a phone and not real data. No phone was attached. Feature checks take `<app folder> <empty output folder>`; run without them they stop at once with a "path" error, which is not a failure of the app.

## Open list
1. Opening Today on a busy day (31 foods, CPU 4x): about 75 ms, worst 110 to 190 ms. That is one layout of the long page, once per tab switch (not field-sizing: 73 vs 71 ms without it); taps don't pay it. Only worth more work if it feels slow on the phone (`content-visibility` on meal cards would be the try).
2. The shared bench measures an empty day; `check-small.js --bench` measures a busy day, both a full redraw and a tap.
3. app-check only sees the first-run quiz; a fixture of a set-up app for `--with` would let it check every tab.
4. Growth: index.html +23% lines since 0.48.0 (lookup, nutrients, suggested target, Catch Up); redraw on seed data unchanged.
(Fixed 2026-12-22 in 0.55.1: two copies open at once no longer overwrite each other (storage listener; check: suite/claude/check-two-windows.js); (its restore was already safe: parseBk rebuilds every backup).)
(Fixed 2026-12-22 in 0.55.2: a tap on a busy day redraws in 27 ms instead of 42 to 45 (worst 43 to 56 instead of 63 to 71; CPU 4x, `check-small.js --bench`). The old item 1 was misread: 0.55.0 had already made `fitNames` a no-op (field-sizing), the 68 ms was a full redraw, and a tap's cost was the DOM diff walking every node. The diff now skips any part that is already the same and has no field or open section inside (`isEqualNode`).)

## Log
| Date | Version | Parts | Fixed | Worst finding |
|---|---|---|---|---|
| 2026-11-29 | v0.45 | bloat, health, speed | 0.45.1: sw.js now the shared network-first helper (old calorie-tracker caches deleted); badge.png removed; unreadable save kept; three-part version | sw.js cache-first trap for shared files |
| 2026-12-16 | 0.48.0 | bloat, health, speed | nothing zero-risk found | two copies open at once lose edits |
| 2026-12-21 | v0.55.0 | bloat, health, speed | nothing zero-risk found | busy-day redraw 68 ms on a budget phone |

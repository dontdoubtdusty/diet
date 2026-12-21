# Checkup results

Procedure: root `claude/checkup.md`. Bench: `node suite/claude/bench.js diet` (headless Edge; shared by all Big apps). Save checks: `node suite/claude/check-unreadable.js`, `node suite/claude/check-bad-shape.js`. Sync: `node claude/kit/mobile/tools/sync-sim.js diet/sync.js`. Phone check: `node claude/kit/mobile/tools/app-check.js diet --gate`.

## Baseline (2026-12-16, v0.48.0)
| Number | Value | Last run (2026-11-29, v0.45) |
|---|---|---|
| Total size (no .git) | 206 KB | 198 KB |
| index.html | 135 KB, 1,182 lines | 133 KB, 1,168 lines |
| Inline script syntax | OK (node --check, both scripts) | OK |
| Named functions with no callers | 0 | 0 |
| Copy-paste blocks | 0 (only the section divider lines repeat) | not counted |
| Shared files vs kit masters | sync.js, guard.js, feedback.js identical | not checked |
| Empty catch blocks | 15 (index 4, sync 4, guard 3, feedback 4); all best-effort storage, history or capture calls | 11 (same regex on v0.45.1 files gives 10) |
| Network calls without their own timeout | 2, both in shared sync.js (Firebase SDK load, getDocFromServer) | 2 (sync) |
| Unreferenced files | none | badge.png (removed) |
| TODO/FIXME, console.log, debugger | 0 / 0 / 0 | 0 / 0 / 0 |
| Start-up errors and warnings | 0 (4 bench runs, 5 opens each) | 0 (5 runs) |
| Cold first paint / load (ms) | 1,148 to 2,868 / 1,104 to 2,722 (4 runs; machine busy) | 628 / 306 |
| Warm first paint / load, avg (ms) | 123 to 286 (worst 568) / 99 to 201 (worst 343) | 152 (worst 228) / 75 (worst 85) |
| R() redraw avg / p99 / worst (ms, 300 calls, bench seed data) | 0.12 to 0.14 / 0.7 to 1.0 / 1.0 to 2.1 | 0.10 / 0.70 / 0.80 |
| R() redraw with a real day (31 items on Today, 60 calls) | 15.7 avg, 25.1 worst (patch 8.9, fitNames 5.0, building the HTML 0.4) | not measured |
| R() with 302 items in one meal (30 calls) | 217 avg, 286 worst | not measured |
| JS heap | 1.5 MB | 1.5 MB |
| DOM nodes after 60 redraws | 2,537 | 2,535 |
| app-check (CPU 4x, phone screen) | PASS; cold first paint 6,532 ms; 1 finding (version label 10 px); first-run quiz only | not run |
| check-bad-shape / check-unreadable / sync-sim | PASS 48 of 48 / PASS 7 of 7 / PASS 5 scenarios | check-unreadable only |

Speed measured on the PC in headless Edge, not a phone. Other sessions were running Edge at the same time, so the load
times swing a lot: the v0.45.1 files benched alternately with v0.48.0 in the same minutes gave cold 940 to 1,296 ms and
warm load worst 3,717 ms, the same spread, so the slower load times are the machine, not the code. The bench's fixed
port was taken by another session; it ran from an unchanged copy with only the two port numbers moved (8865/9433), and
app-check the same way (8890/9440).

## Open list
1. Two copies open at once lose edits: each copy saves its own in-memory log over the other's (the Suite and Big Skinny share one origin). Found by Chaos Chick; card on the board. Probably every Big app.
2. Redraw cost with a real day: R() 15.7 ms avg on the PC (likely 60 ms or more on a 4x slower phone) on every tap. `fitNames` forces a layout per name box (5 ms); reading all heights first, then writing, should save about 5 ms per redraw on the PC. Measure with the 31-item day before and after.
3. The bench measures an empty day (seed foods, nothing logged), so it cannot see item 2. The Suite's `bench.js` needs a fixture with a logged day (suite note, not changed here).
4. app-check only sees the first-run quiz; keeping a fixture of a set-up app for `--with` would let it check every tab.

## Log
| Date | Version | Parts | Fixed | Worst finding |
|---|---|---|---|---|
| 2026-11-29 | v0.45 | bloat, health, speed | 0.45.1: sw.js now the shared network-first helper (old calorie-tracker caches deleted); badge.png removed; unreadable save kept; three-part version | sw.js cache-first trap for shared files |
| 2026-12-16 | 0.48.0 | bloat, health, speed | nothing zero-risk found | two copies open at once lose edits |

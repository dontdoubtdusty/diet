# Checkup results

Procedure: root `claude/checkup.md`. Bench: `node suite/claude/bench.js diet` (headless Edge; shared by all Big apps). Save check: `node suite/claude/check-unreadable.js`.

## Baseline (2026-11-29, v0.45)
| Number | Value |
|---|---|
| Total size (no .git) | 198 KB |
| index.html | 133 KB, 1,168 lines |
| Inline script syntax | OK (node --check) |
| Named functions with no callers | 0 |
| Empty catch blocks | 11 |
| fetch calls without a timeout | 2 (sync) |
| Unreferenced files | badge.png |
| TODO/FIXME, console.log, debugger | 0 / 0 / 0 |
| Start-up errors and warnings | 0 (5 runs) |
| Cold first paint / load (ms) | 628 / 306 |
| Warm first paint / load, avg (ms) | 152 (worst 228) / 75 (worst 85) |
| R() redraw avg / p99 / worst (ms, 300 calls) | 0.10 / 0.70 / 0.80 |
| JS heap | 1.5 MB |
| DOM nodes after 60 redraws (counts discarded nodes too) | 2,535 |

Speed measured on the PC in headless Edge with the app's seed data, not a phone and not real data.

## Open list
Nothing open.

## Log
| Date | Version | Parts | Fixed | Worst finding |
|---|---|---|---|---|
| 2026-11-29 | v0.45 | bloat, health, speed | 0.45.1: sw.js now the shared network-first helper (old calorie-tracker caches deleted); badge.png removed; unreadable save kept; three-part version | sw.js cache-first trap for shared files |

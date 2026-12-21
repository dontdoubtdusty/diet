Chaos Chick | Big Skinny Health 0.48.0 | setup quiz, Add, Today rows, hold-to-drag, two copies open, clock, backups | about 25 minutes

How it was run: headless Edge as a 412 px phone, real touch events over the DevTools protocol (multi-touch for the two-finger cases), error log and guard.js log read after every step. Not tried: a real app switch or screen lock (headless cannot hide the page, so pointercancel from the system was not seen), real rotation (a resize stood in), closing during a sync, the Suite frame itself.

## Breaks, worst first
1. Lost data: with two copies of the app open, the edit made in one disappears. Each copy keeps the whole log in memory and saves all of it, so the last copy to save (including the save when a copy is hidden or closed) wins.
   Repeat: open the app in two tabs. In tab A add "fromA" to Dinner. In tab B add "fromB" to Dinner. Storage now holds only fromB. Reload A: it shows only fromA, and its save has now removed fromB. 1 of 1, deterministic.
   Likelihood: real on a phone. The Suite shows Big Skinny in a frame from the same site, so the Suite and the installed Big Skinny share one storage; both sitting in recent apps is enough. Probably every Big app. Fix idea: listen for the `storage` event and reload the log (or refuse to save over a newer copy).
2. Wrong: no upper limit on calories. "whale" at 99,999,999 cal is accepted; Today then shows "99,999,881 cal over today", the ring's number spills outside the circle, and the row's calorie box shows "99999" (cut off).
   Repeat: Add > type a name > Cal 99999999 > Add to Breakfast. 1 of 1.
3. Wrong: a zero-calorie food cannot be logged ("air", 0 cal: "Enter the calories for one serving."). Black coffee, water or diet soda cannot go in the log.
   Repeat: Add > type "water" > Cal 0 > Add. 1 of 1. (Negative calories are refused too, which is right.)
4. Wrong: setup question 2 wipes the month and the year after any rejected Next (born 2030, born 1900, or a missing month). Same as Lost Larry's finding.
   Repeat: setup > Male > month April, year 2030 > Next. Message shows and the month is reset; year only, no month > Next clears the year. Each seen once (2 of 2).
5. Ugly: renaming a food on Today to nothing keeps a row with no name (the Add tab turns a blank name into "Food", Today does not).
   Repeat: Today > tap a food's name > delete all of it > tap elsewhere. 1 of 1.
6. Ugly: logging while the phone clock is 3 days ahead puts the food on that future day; after the clock is put right it is invisible (not on Today, not in Week) until the date arrives, then it shows up already logged.
   Repeat: clock +3 days > open > add "future" to Breakfast > clock back > open. 1 of 1.
7. Ugly: a 10,000-character food name is accepted as is.

## Hold-to-drag (0.48.0), what was thrown at it
All with touch on the dots of a food on Today. No errors in any run.
- Tap on the dots: nothing happens. Held.
- Quick drag from the dots, no hold: the page scrolls, nothing moves. Held.
- 200 ms hold, then drag to Lunch: the page scrolls (186 px), nothing moves. Held.
- 420 ms hold, drag to Lunch: the row lifts after the hold, Lunch gets the dashed outline and the drop line, "Moved burrito to Lunch" with Undo; Undo puts it back. Held.
- Hold with 6 px of finger jitter: still lifts. Held.
- Reorder inside one meal, drop on the header (outside any meal: nothing moves), 1.2 s hold then lift without moving (nothing moves). Held.
- Drag to the bottom edge: the page scrolls by itself, drop on Snacks works. Held.
- A second finger lands mid-drag, or taps a bottom tab mid-drag: the drag ends on lift where the row was, the tab does not change, no ghost row is left behind. Held.
- Resize from portrait to landscape mid-drag: no ghost left, nothing moved. Held.
- A horizontal swipe that starts on the dots does not change tab. Held.
- 302 foods in one meal: the drag still works, but every redraw takes about 0.2 s on the PC.
- Ugly: while dragging, the lifted row sits over the meal it is going into and hides that meal's title and the drop line (see Contrast Connie and the board).

## What held up
- Double tap on "Add to Breakfast" adds once (the boxes clear after the first).
- HTML, quotes, backslashes, emoji and right-to-left text in food names are shown as typed; nothing runs.
- Servings on the Add tab: -3, 0 and 1e9 fall back to 1. On Today, ten fast taps on minus stop at 0.25; -4 and 100000 are refused with "Enter servings between 0 and 50."
- Setup quiz limits: birth year 13 to 100 years, feet 3 to 8, inches 0 to 11, weight 70 to 700 lb, each with a clear message.
- Reload right after adding a food: kept (the save on page hide works).
- Import of a non-JSON file, a backup of the wrong shape and a backup from a newer version: each refused with a message, data untouched.
- check-bad-shape (48 of 48) and check-unreadable (7 of 7) pass: damaged saves are kept aside.
- No script errors and no guard.js entries in any run (the only console lines were headless Edge refusing vibrate before a real tap).

CHAOS FAIL

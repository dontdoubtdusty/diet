Contrast Connie | Big Skinny Health 0.48.0 | re-run of the 2026-12-16 run on the same version: the 12-16 Connie script again (every tab, deuteranopia and protanopia, 40 Tab presses on Today, 275 px, dark), app-check, contrast-check | about 15 minutes

How it was run: headless Edge as a phone with a week of food logged (some days over, some under), `app-check.js diet` (it stops at the setup quiz, so it saw only the first screen), `claude/tools/contrast-check.js diet`. No app code has changed since 12-16 (README and shared `sync.js` text only). Not checked: TalkBack, Android's font size setting.

## Blockers
None.

## Barriers
All four from 2026-12-16 are still there, with the same sizes:
1. Food row targets on Today: delete X 22 x 30, bookmark 25 x 33, servings minus and plus 28 x 28, drag dots 22 x 34; the same X on My foods and weigh-ins.
2. Moving a food to another meal is drag only; the dots have tabIndex -1.
3. Low contrast: light "cal left" chip and the picked Activity button; dark picked filter chip on My foods 1.80:1 (contrast-check). Also from contrast-check: the light theme's on/over chips 3.31:1 and 3.69:1, the recipe tag 3.59:1.
4. At 150 % zoom (275 px) Today is 293 px wide (runs off the right edge), and the Activity buttons are cut short.

## Rough spots
1. Week chart: within and over target are green and red only; the numbers and the under / over list say it too.
2. Text under 12 px: "CAL LEFT" in the ring is 8 px (12-16 said about 9), bottom bar 11 px, "Add" 9 px, Week chart numbers 10 px, Goal axis 10 px, version 10 px.
3. While dragging, the lifted row covers the meal title it is over.
4. No visible change on the dots during the 350 ms hold (haptic tick only).
5. Tab order ends on the "Big Skinny Health" title with no focus ring before wrapping to the gear.

## What already works for her
- A visible focus ring on every control, in a sensible order; Escape cancels a drag.
- Every icon button has a name ("Delete cake", "Fewer servings of cake", "Add food to Lunch").
- Over or under target always in words too. Reduced motion honoured. Light, Dark and Day/Night themes.

CONNIE CAN PLAY

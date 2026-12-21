Contrast Connie | Big Skinny Health 0.48.0 | every tab, light and dark, deuteranopia and protanopia, keyboard only, 320 and 275 px wide | about 15 minutes

How it was run: headless Edge as a phone; colour blindness through Edge's own vision simulation; `claude/tools/contrast-check.js diet`; a script listing text under 12 px and controls under 44 px on each tab; 40 Tab presses on Today. Sound is not used by the app (haptics only, and they can be turned off). Not checked: a real screen reader, Android's system font size (the app sets every size in px, so it may not grow).

## Blockers
None. Every task can be done by touch, and everything colour says is also said in words or numbers.

## Barriers
1. Small touch targets on every food row (Today): delete X 22 x 30 px, bookmark 25 x 33, servings minus and plus 28 x 28, servings box 40 x 28, drag dots 22 x 34. The rule is 48 px. Same X (22 x 30) on My foods and on weigh-ins (Goal). Affects shaky hands and big fingers; the X sits next to the bookmark, so a miss deletes or saves the wrong thing (delete has Undo). Smallest fix: grow the hit area with padding, not the icon.
2. Moving a food to another meal needs a press-and-hold drag; there is no keyboard or tap way (the dots cannot take focus, tabIndex -1). Affects keyboard and switch users and anyone who cannot hold still for 350 ms. The workaround is delete and add again. Smallest fix: a "Move to" choice somewhere on the row (or make the dots a button that opens a meal picker).
3. Low contrast, light theme: "1,118 cal left today" chip at the top of Today, orange on peach, 2.0:1; the picked Activity button ("Some"), orange on white, 2.4:1. Dark theme: the picked filter chip on My foods ("All"), white on light green, 1.8:1. Smallest fix: darker orange text, or white text on the solid colour.
4. At 150 % zoom (275 px wide) Today runs off the right edge (meal + buttons cut), the header settings gear covers "Health", and the Activity buttons read "Sitti...", "On f...", "Phy...". At the rule's 320 px nothing overflows, but the gear covers the version label ("v0.48").

## Rough spots
1. Week chart: "Within target" and "Over target" bars are green and red only; under deuteranopia and protanopia they look the same olive. The numbers above the bars, the target line and the "560 under" / "840 over" list below still say it, so nothing is lost. Smallest fix: a pattern or outline on over-target bars.
2. Text under 12 px: bottom bar labels 11 px and "Add" 9 px (already on the open reminders for Skinny), "CAL OVER" / "CAL LEFT" in the ring about 9 px, Week chart numbers 10 px, Goal chart axis 10 px, recipe tag 10 px, version 10 px.
3. While dragging a food, the lifted row covers the title of the meal it is over and the drop line, so it is hard to see where it will land.
4. No visible change on the dots during the 350 ms hold; only a haptic tick when the row lifts, and haptics can be off.

## What already works for her
- A visible focus ring on every control, in a sensible order (header, day, activity, each meal's + and rows).
- Escape cancels a drag.
- Every icon button has a name ("Delete burrito", "Fewer servings of Banana (medium)", "Add food to Lunch").
- Reduced motion is honoured (transitions drop to 0.01 ms).
- Over or under target is always in words too ("282 cal over today", "CAL OVER").
- Dark theme follows the phone, plus Light, Dark and Day/Night.

CONNIE CAN PLAY

Contrast Connie | Big Skinny Health 0.49.0 (color build, not committed) | every tab in light and dark, keyboard focus, deuteranopia and protanopia, after the move to the color bible | about 20 minutes

How it was run:
- `app-check.js diet`, plain and with `--vision deuteranopia` / `--vision protanopia`.
- `a11y-check.js diet --setup claude/playtests/a11y-setup.js`. The setup builds a profile with five foods and an over-target day. The check covers every bottom tab in light and dark, text against every gradient stop, and 25 Tab stops per tab with the focus mark measured against what is behind it.
- `contrast-check.js` on the CSS.
- Every close-up was looked at before this was written.

## Blockers
None.

## Barriers
1. **The focus ring vanishes on the orange Today header.** The ring is the tab's Ink at 70%, so on the orange header it is orange on orange (1:1). Previous day, Go to today and the activity buttons show no ring at all; the close-up confirms it. Week's green ring (1.63 to 2.97:1) and My foods' red ring (1.59 to 2.19:1) are faint too, worst on Undo on the dark toast.
   - Who: keyboard users, low vision.
   - Smallest fix: one ring color that is not a hue, such as the text color with a 2 px offset.
2. **The weigh-in date box shows no focus mark** in light or dark.
3. **Text fields only glow.** Food name, servings, totals, search, sort and weight get an 18% glow (1.14 to 1.32:1) and a thin tan border. You can see it, but only just.
4. **Dark picked filter chip "All" on My foods: white on `#c9d1da`, 1.54:1.** It was 1.80 before. The new graphite done color made it worse.
5. **Dark "190 cal over today": `#ac570d` on `#1f1815`, 3.44:1** (13 px bold, needs 4.5). The bible says small dark-mode text in a hue uses Soft. This uses Ink.

## Rough spots
1. Over and on chips (`.chip.over`, `.rtag`): red on pink, 3.5:1.
2. The greeting name (`.hello span`): 4.07:1 light, 3.05:1 dark.
3. Meal categories use other apps' hues: Lunch is Minty green, Breakfast is Nudgy yellow. This was raised before as a palette question. It is not a color-blind problem, because every meal is named.
4. The version label is 10 px.

## Still there from 2026-12-20 (not re-run this time)
These need no color check, and the color build did not touch them:
- small food-row targets
- moving a food between meals is drag only
- Today runs off the edge at 275 px
- "CAL LEFT" is 8 px

## What already works for her
- All body text and the new hero pass in both themes.
- Nothing relies on color alone. The deuteranopia and protanopia views read the same as normal.
- Skinny is one of only two Big apps with its own `:focus-visible` rule. It just needs a color that shows on its own headers.

## Not checked
- a real phone
- Android's font size setting
- TalkBack
- focus after a redraw
- holds and timing

CONNIE CAN PLAY

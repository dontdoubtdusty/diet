# Big Skinny Health board

## Doing
## Needs testing
- **Skip setup and sign in** [Setup]: on a phone or browser where Big Skinny was never opened, tap Skip setup and sign in on the first question and sign in for real. Your log should appear on Today without answering the questions (the check here used a stand-in for sync).
- **Sync on two devices** [Sync]: the rest of the phone checks passed (owner, 2026-12-24). Update the app on every synced device (data v9), sign in on two, change something on one and see it on the other. Then change something on one while the other is offline: Settings shows the spare copy and Restore works.

## Up next
- **Two copies open lose edits** [High, Bug]: the Suite and Big Skinny (or two tabs) share one storage; each saves its whole in-memory log, so the last to save wins and the other's edit is gone. Probably every Big app. Steps: `claude/playtests/2026-12-16-chaos-chick.md` break 1.
- **New install says foods unused 90+ days** [High, Bug]: My foods shows "8 saved foods ... haven't been logged in 90+ days" on day one; never-logged starter foods count as stale (index.html line 628). Larry and Jimmy both hit it.
- **Birth question wipes what was typed** [Bug]: a rejected Next on setup question 2 clears the month and the year.
- **No calorie cap** [Bug]: 99,999,999 cal is accepted; the ring number spills out of the circle and the row shows "99999".
- **Zero-calorie foods refused** [Bug]: water, black coffee, diet soda can't be logged ("Enter the calories for one serving"). Decide whether 0 is allowed.
- **Drag dots hard to find** [UX]: faint, no hint that a hold moves the food, no visible change during the hold; the lifted row covers the target meal's title and drop line.
- **Redraw cost with a real day** [Speed]: R() 15.7 ms avg on the PC with 31 foods logged (fitNames 5 ms of it); details in `claude/checkup.md` open list.
- **Blank food name on Today** [Bug]: renaming a food to nothing leaves a row with no name (Add turns blank into "Food").
- **Setup and Goal wording** [UX]: question count goes "1 of 6" to "5 of 7"; BMR, Maintenance and Daily deficit unexplained; bookmark icon on rows unlabelled; Settings "Storage: Not kept yet: the browser..." has two colons.
- **Future-day food after a clock change** [Bug]: food logged with the clock ahead sits invisibly on that future date.
- **README to the owner's format** [Docs]: README is not in the Drowse format yet; its Features list is a long feature dump.
- **Accessibility from award-winning apps** [Accessibility]: after the Connie cards. Steps for this app: 1 Easier to use panel, 4 high contrast, 5 landscape, 8 gentle wording (over target), 9 vibration (food logged); 6 and 7 are already cards here. Plan, heaviest first: GitHub root `claude/kit/mobile/accessibility-plan.md`.
## Ideas

Lost Larry | Big Skinny Health 0.48.0 | fresh install, setup quiz, Add, Today, every tab, Settings, drag handle | about 20 minutes

How it was run: headless Edge as a 412 px phone, real touch events over the DevTools protocol, screenshots read by Claude. Not a truly fresh session: the same session had just run the checkup and read the drag code.

## Timeline
- 0:00 "Welcome! Let's set your daily calorie target." Taps Male. Right, next question.
- 0:20 "When were you born?" Types 1985, skips the month box, taps Next: "Pick a month and enter the year." The year he typed is gone, so he types it again, and picks a month. (About 20 seconds.)
- 1:00 Height, weight, goal: clear. Notices "Question 4 of 6" became "Question 5 of 7". Shrugs. (A few seconds.)
- 1:40 Activity and pace: clear, the hints under each choice help.
- 2:00 "All set": 2,060 calories a day. Doesn't know "Resting burn (BMR)", "Maintenance" or "Daily deficit"; ignores them and taps Start tracking. (About 10 seconds.)
- 2:20 Today. The toast says "Tap + to log your first food". Taps the ring first (nothing), then the yellow + on Breakfast. Lands on Add food with Breakfast picked. Right.
- 2:40 Taps "Banana (medium)": "Added Banana (medium) to Breakfast" with Undo. Right.
- 3:00 Types "burrito", taps "Add to Breakfast": "Enter the calories for one serving." Types 650, adds. Right.
- 3:30 Lunch, types "chicken", the list narrows to Chicken breast, taps it. Right.
- 4:00 Back on Today: Eaten 942, Left 1,118, ring moved. Clear. Sees a green bookmark next to Banana and an empty one next to burrito; not sure what it means. (About 30 seconds; leaves it.)
- 4:30 Sees faint dots left of each food. Taps them: nothing. Drags them quickly: the page scrolls. Gives up on them. Only after holding still on the dots does a row lift (no hint that holding does anything). (About 1 minute.)
- 5:30 Week: bars, "0 of 6 full days logged". Clear on day one.
- 6:00 My foods: "8 saved foods and recipes haven't been logged in 90+ days. Review / Not now." He installed the app six minutes ago. Thinks it is broken or that someone else used it. (About 1 minute; taps Not now.)
- 7:00 Goal: target, pace, weight chart "Log another weigh-in to see your trend." Clear.
- 7:30 Gear icon: Settings. Long page; finds About you, Sync, Backup. Phone Back returns to Today. Right.
- 8:00 Swipes left on Today: moves to Week. Swipes right: back. Right.

## Confusions, worst first
1. My foods tells a brand-new user that 8 foods haven't been logged in 90+ days (My foods tab, the clean-up card; 1 of 1 fresh install, and the code makes it certain: `stale` in `foodRows`, index.html line 628, counts a food with no last-logged date as unused). The starter foods were never logged, so they count as unused from the first minute. Larry thought the app was broken. Smallest fix: count a food as unused only when it is 90 days old (or was last logged 90 days ago), not when it was never logged.
2. A failed Next on "When were you born?" clears what he typed (setup question 2). Type a year, skip the month, tap Next: the year box is empty again; the same happens with a month and a bad year (the month resets). Smallest fix: keep the boxes' values when showing the message.
3. The drag dots give no sign of what they do or that they need a hold (Today, left of each food). They are faint (45 % opacity), a tap does nothing, a quick drag scrolls, and nothing changes during the 350 ms hold until the row lifts. Larry only found it by accident. Smallest fix: a short "Hold the dots to move" line the first time a meal has two foods, or a visible press state on the dots while the hold counts.
4. Bookmark icons on food rows (Today): green filled vs outlined; no label says "saved to My foods". Smallest fix: the aria label exists ("Save burrito to My foods"); show it as a toast on first tap, or a tiny "Saved" word.
5. Jargon on the "All set" summary and the Goal tab: "Resting burn (BMR)", "Maintenance", "Daily deficit". Smallest fix: one short line under each ("what you burn at rest", "what keeps your weight the same", "how much under that you eat").
6. The question count changes during setup: "Question 1 of 6", then "5 of 7" after the goal weight (a pace question is added), and back to "6 of 6" if the goal is above the current weight. Smallest fix: count the pace question from the start, or drop the "of N".

## Guesses that were right
- The yellow + on each meal opens Add with that meal picked; the big Add button in the bar does too.
- Tapping a saved food logs it at once, with Undo in the toast.
- The search box narrows the list as he types; "No saved foods match. Enter the calories above and tap Add." tells him what to do.
- The ring and the Target / Eaten / Exercise / Left list update at once.
- The empty Exercise card says what exercise does: "Calories burned add to what you can eat."
- Swiping between tabs, and the phone Back button from Settings.

LARRY GOT LOST

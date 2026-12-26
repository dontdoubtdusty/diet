# Changelog

## 0.56.0 (2026-12-26)
- New phone, same log: the first setup question now has **Skip setup and sign in**. Sign in to bring your synced log over, or restore a backup file, without answering the questions again.

## 0.55.3 (2026-12-23)
- The app's fonts now come with it instead of from Google, so it looks the same with no connection.

## 0.55.2 (2026-12-22)
- Tapping on a busy day is faster: with 31 foods logged, a tap that changes a serving redraws in about 27 ms instead of 43 on a slower phone (the app now skips the parts of the screen that did not change).

## 0.55.1 (2026-12-22)
- If the app is open twice (the installed app and a browser tab, or inside Big Juicy Suite), a change made in one no longer gets wiped out when the other saves: each picks up the other's changes.

## 0.55.0 (2026-12-21)
- Opens faster on a weak signal: if the internet hasn't answered within 1.5 seconds, the app opens from the copy saved on your phone (it used to wait as long as the signal took). A newer version still shows up the next time it loads.
- Opens to your last screen at once: the app shows how its start screen looked last time while it loads, then the real one replaces it. On a weak signal Big Minty's screen filled in at 1.6 seconds instead of 3.1.
- **Welcome back** after a week or more away: days you didn't log are left out of your averages, so nothing shows as a red gap. "Start from today" starts the streak fresh.
- **Download log (CSV)** in Backup: foods with their nutrients, exercise and weigh-ins, as a spreadsheet file.
- Food names wrap to fit their box by themselves (the browser does it now), so long lists redraw about a third faster on a slower phone.

## 0.54.0 (2026-12-21)
- Long-press the Big Skinny icon on your phone for a **Log food** shortcut: it opens straight to Add.
- **Copy a whole day:** on a past day with food logged, a button at the bottom copies all of that day's food (every meal) onto today, each item into the same meal. Exercise is not copied. Undo is on the message that follows.

## 0.53.0 (2026-12-21)
- A **Suggested target** card on the Goal tab. After about 2 weeks of logging food and weighing in, it looks at the last 3 weeks: what you ate on the days you logged, and which way your weight went. From that it works out what your body really burns and suggests a daily target for your pace.
- It only suggests. Tap **Use** to take it (you can undo, or go back to the estimate any time), or **Not now** and it asks again in a week. Until it has enough to go on, it shows how many days you've logged so far.

## 0.52.0 (2026-12-21)
- **Scan barcode** on the Add tab: point the phone's camera at a food's barcode. A food you've scanned before is logged straight away, even offline. A new one is looked up on Open Food Facts, a free food database, and shows its calories, serving, protein, carbs and fat; **Add** saves it to My foods with its barcode and logs it, or **Edit first** lets you fix it.
- **Search online** on the Add tab: type a food and look it up on Open Food Facts, then pick the right product.
- Where the camera can't read barcodes, or isn't allowed, you can type the number under the barcode instead.
- A barcode that isn't in Open Food Facts opens a new food for you to fill in from the label, and the next scan finds it.
- A food in My foods shows its barcode, with a button to remove it.
- If you sync, update the app on your other devices too: an older version stops syncing until it is updated.

## 0.51.0 (2026-12-21)
- Protein, carbs and fat: give a food its numbers from the label (My foods, under Nutrition per serving), and every serving you log counts them. Recipes add up their ingredients.
- A Nutrients card on Today shows the day's protein, carbs and fat, with each one's share of your calories. If some foods have no numbers yet, it says how many were counted.
- Optional trackers under **Settings > Nutrients**. **Added sugar** has a daily limit (General 10% of calories, Watching 5%, or your own number). **Cholesterol** shows saturated fat, cholesterol and fiber (General, Lowering LDL, or your doctor's numbers). Each one adds its boxes to foods and a row on Today that turns red when you go over.

## 0.50.0 (2026-12-21)
- Move a food to another meal without dragging: tap the dots next to it and pick the meal. With a keyboard, the up and down arrow keys on the dots move it, into the next meal at the ends. Undo puts it back.
- The X, save and servings buttons on food rows take a 48 px tap, easier to hit with a thumb, and look the same as before.
- On the Week chart, days over the target have striped bars, not just a different color.
- Fits on a narrow phone or at 150% zoom: food rows put the calories, save and delete on a second line, the Activity buttons get their own row, and the version moves under the name instead of under the gear.
- Text is 12 px or more: "CAL LEFT" in the ring, the bottom bar, the Add label, the Week and Goal chart numbers, and the version.
- The over chips, the greeting name and the Delete links read more clearly in light mode; the weigh-in date box shows the focus ring.

## 0.49.1 (2026-12-21)
- Colors follow the new color bible rules: text in a tab's color uses a text tone, Ink in light mode and Soft in dark (the dark "cal over today" line was Ink, 3.44:1).
- The picked filter chip on My foods uses the card color for its text, so it reads in dark mode (was white on light gray, 1.54:1).
- One shared two-tone focus ring replaces the app's ring (the tab's color at 70%, which vanished on the colored headers) and the field glows.

## 0.49.0 (2026-12-20)
- Big Skinny is fully orange now, its own color in the Big apps rainbow: logo, wordmark, background and the home screen icon.
- Tabs, meals, exercise and the weight line use the shared Big apps colors; checks and "good" marks are graphite, the same in every Big app.

## 0.48.0 (2026-12-15)
- To move a food on a phone, press and hold its dots for a moment before dragging. Scrolling past the dots no longer moves things by accident.

## 0.47.0 (2026-12-13)
- When two devices change your data before they sync, the newer change still wins, but the other one is no longer lost: it is kept on the device as a spare copy you can put back from Settings (Restore it). Restoring keeps what it replaced, so it can be undone.
- A phone whose clock runs slow no longer loses its newest changes to another device.

## 0.46.1 (2026-12-12)
- If the app’s saved data is ever damaged, the app still opens (keeping a copy of the damaged data) instead of showing a blank screen.

## 0.46.0 (2026-12-12)
- Settings shows whether your phone is keeping the app’s saved data, and lists recent problems.

## Earlier versions
- Calorie tracking with a setup quiz, food and exercise logging, weekly view, saved foods, weight goal and syncing between devices.

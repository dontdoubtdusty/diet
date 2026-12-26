# Big Skinny Health

A simple calorie tracker that runs in your browser. It's part of the Big apps, alongside [Big Minty Finances](https://github.com/dontdoubtdusty/budget), [Big Saucy Recipes](https://github.com/dontdoubtdusty/cooking), [Big Nudgy Reminders](https://github.com/dontdoubtdusty/reminders), [Big Shiny Rounds](https://github.com/dontdoubtdusty/cleaning), [Big Healthy Habits](https://github.com/dontdoubtdusty/habits) and [Big Tidy Home](https://github.com/dontdoubtdusty/backroom-cleanup). You can also open it inside [Big Juicy Suite](https://github.com/dontdoubtdusty/suite), which holds all of them except Big Shiny Rounds in one place. It's one file (`index.html`) with no build step and no server.

## Features

- A first-run setup that works out a daily calorie target (Mifflin-St Jeor formula, adjusted for activity level and weight-loss pace). Already use the app on another device? Skip it and sign in, or restore a backup
- An activity picker on Today (Sitting, Some, On feet, Physical) for how much you moved that day outside workouts. Each day's target follows it, and new days start at your usual level. Workouts are logged as exercise, so they aren't counted twice.
- Your goal weight and pace on the Goal tab. The details that rarely change (sex, birth month and year, height, usual activity) are under **Settings > About you**, and your age keeps itself up to date from your birth month.
- Logging food for breakfast, lunch, dinner and snacks, with servings, brands and serving sizes
- Protein, carbs and fat per food (from the label) and per day, on a Nutrients card on Today with each one's share of your calories. Optional added sugar and cholesterol trackers (saturated fat, cholesterol and fiber) under **Settings > Nutrients**, with limits from your calorie target or your own numbers. General guidance, not medical advice.
- Logging food by weight: give a saved food a serving size in grams or ounces (like 100 g), then pick it on the Add tab and enter what it weighs. You can type grams or ounces either way, and the weight stays editable on Today.
- Logging exercise, with calories burned estimated from duration and intensity
- Weight tracking on the Goal tab: log weigh-ins (or add one from the Add tab), see a trend chart against your goal, and edit your history. Your latest weigh-in becomes your current weight, so your daily target stays up to date.
- Scan a food's barcode or search for it online (**Scan barcode** and **Search online** on the Add tab). New foods come from [Open Food Facts](https://world.openfoodfacts.org), a free, open food database, with their calories, serving and nutrients; adding one saves it to My foods with its barcode, so scanning it again logs it at once, even offline. Where the camera can't read barcodes, type the number under it. Food data is shared and can have mistakes, so check it against the label.
- Saved foods and recipes, so you can log something with one tap. On My foods you can search, sort (newest, A–Z, most used), filter, and clean up foods you haven't logged in 90+ days
- A 7-day chart showing how each day compared with your target
- Light, dark and automatic themes, plus a Day/Night option that switches to dark at 6pm and back to light at 6am
- Light haptic ticks when you save, delete, finish or toggle something, and buttons that visibly press in on every tap. Turn haptics off under **Settings > Haptics**.
- Backups you can share, download and import, with a weekly reminder
- **Download log (CSV)** under **Settings > Backup**: foods with nutrients, exercise and weigh-ins, as a spreadsheet file
- After a week or more away, a **Welcome back** card: days you didn't log stay out of your averages
- Optional sync across devices with an email sign-in

## Using it

Turn on GitHub Pages for this repo (**Settings → Pages → Deploy from a branch → `main` / root**) and open the link it gives you. You can also open `index.html` straight from your computer, but installing and offline use only work from the GitHub Pages link.

### Install it as an app

- **iPhone or iPad (Safari):** tap Share, then **Add to Home Screen**.
- **Android (Chrome):** tap the ⋮ menu, then **Install app** (or **Add to Home screen**).
- **Computer (Chrome or Edge):** click the install icon at the right end of the address bar.

Once it's installed, it opens full screen with its own icon and works without an internet connection.

### Files

| File | What it does |
| --- | --- |
| `index.html` | The whole app |
| `sync.js` | Optional sync across devices (shared by all the Big apps) |
| `guard.js` | Asks the browser to keep the saved data, and keeps a short log of problems shown in Settings (shared by the Big apps) |
| `feedback.js` | Haptic ticks and button press feedback (shared by all the Big apps) |
| `manifest.webmanifest` | The app's name, colors and icons, used when it's installed |
| `sw.js` | Saves a copy of the app so it opens offline (food lookups are never cached; their answers are saved in My foods) |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | The app icon at each size browsers and phones ask for |

**When you update the app:** nothing extra to do. Installed copies load the newest files whenever they're online and use the saved copy only when offline.

## Your data

Everything you log is saved in your browser's `localStorage` on your device, and none of it is stored in this repository.

Each website address keeps its own separate storage, so your log doesn't follow you to a new address or device by itself. On iPhone, the home-screen app also keeps separate storage from the same page opened in Safari. Two ways to move it:

- **Backup:** go to **Settings → Share backup** (or **Download backup**) in the old place, then **Import backup file** in the new one.
- **Sync:** sign in under **Settings → Sync across devices** on each device. Your log is then also kept in the Big apps' Firebase database under your account. Sync is off until you sign in.

Scanning and searching send only the barcode number or the words you typed to Open Food Facts (world.openfoodfacts.org and search.openfoodfacts.org), nothing about you. A scanned food keeps its barcode in My foods (`bc`, 8 to 14 digits, with a leading 0 added to 12-digit UPC codes; data version 9, 0.52.0).

Nutrients (protein, carbs, fat and the optional sugar and cholesterol numbers) are saved with each food and copied onto what you log. Saves from before version 0.51.0 have none, so the Nutrients card stays hidden until you add some.

## Credits

The fonts are [Fredoka](https://fonts.google.com/specimen/Fredoka) and [Nunito](https://fonts.google.com/specimen/Nunito), which ship with the app (`fonts/`, SIL Open Font License).

The calorie estimates are general guidance, not medical advice.

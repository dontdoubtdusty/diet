# Sugar tracking research

Written 2026-12-20 from a research agent's web search, for the board's Ideas card "Optional sugar tracker".
Nothing built. Owner's ask: Big Skinny optionally tracks sugar in foods against a healthy amount, set by a profile:
free (within healthy recommendations), watching my sugar, prediabetic, or diabetic.

## The short version
Only the general and "watching" profiles have official sugar numbers. No major diabetes body (ADA, Diabetes UK) gives
a daily sugar gram limit for prediabetes or diabetes: they talk about carbohydrate, eating patterns and a plan made
with a doctor or dietitian. The limits are for added (free) sugar, not total sugar.

| Profile | Daily limit | Counts | Basis | Source |
|---|---|---|---|---|
| Free / general | under 10% of calories: 40 g at 1600 kcal, 50 g at 2000, 62 g at 2500 (UK: 30 g fixed) | added / free | % of calories | WHO 2015; NHS |
| Watching my sugar | under 5% of calories: 20 / 25 / 31 g; or AHA 25 g women, 36 g men | added / free | % of calories, or sex | WHO 2015 (conditional); AHA |
| Prediabetic | no official number; default 25 g | added | leans on WHO 5% / AHA | ADA Standards of Care 2026, section 5 |
| Diabetic (type 1 and 2) | no official number; default 25 g, own target offered first | added | the clinician's plan comes first | ADA 2026 section 5; Diabetes UK |
| US Dietary Guidelines 2025-2030 (reference) | "no amount" recommended; at most 10 g per meal; no daily number | added | per meal | DGA 2025-2030 (Jan 2026) |

Sugar is 4 kcal a gram, so 10% of 2000 kcal is 50 g.

## What the research says
- **WHO (2015):** free sugars under 10% of calories (strong), under 5% (conditional, weaker evidence). Sugar in whole
  fruit, vegetables and milk does not count; juice, smoothies, honey and syrups do.
- **AHA:** added sugar under 25 g (women) and 36 g (men), about 6% of calories.
- **NHS / UK SACN:** adults at most 30 g free sugars a day; total sugars reference intake 90 g.
- **US guidelines:** 2020-2025 said added sugar under 10% of calories (the label's 50 g Daily Value). 2025-2030 says
  none is recommended, at most 10 g per meal, with no daily figure (3 x 10 = 30 g is a reading, not official).
- **Diabetes (ADA 2026, section 5):** no sugar gram limit or percent. Personal plan from a dietitian; swap sugary
  drinks for water; keep added-sugar foods to a minimum; high-fiber carbs. For people on insulin, carb counting matters
  more than sugar (a possible later carb tracker). Type 1 and type 2 share the guidance; the difference is insulin.
  The 2027 edition came out 2026-12-14 and was not read in full.
- **Hypos:** Diabetes UK warns sugary drinks and glucose tablets are the treatment for a low. The app must never count
  hypo treatment against the limit or scold for it: a "hypo treatment" flag that leaves the food out of the total.

## Labels: added vs total
- US labels show "Added sugars" (since 2020). UK and EU labels show only total "of which sugars".
- Comparing total sugar to a 25-30 g limit is wrong: fruit and milk alone break it (CSPI's criticism of MyFitnessPal).
- So: store added sugar and total sugar separately. When only total is known, whole fruit, plain milk, plain yogurt and
  vegetables count 0 added; anything else uses its total, marked "estimate (total sugar)" since it may read high.
- Optional: total sugar shown for information against the UK 90 g reference intake.

## Children (if a child profile ever comes)
AHA: ages 2-18 under 25 g added, none under 2. NHS: age 1 10 g, 2-3 14 g, 4-6 19 g, 7-10 24 g, 11+ 30 g. Not a default.

## Other apps
MyFitnessPal: total sugar against a goal scaled from calories (reports from users only). Cronometer: added sugars shown
beside total, custom goals. Lose It!: custom goal. mySugr: a glucose logbook that counts carbs, no sugar goal.

## Suggested defaults
- Off unless turned on. Counts added sugar only.
- Free: 10% of the calorie goal (50 g at 2000).
- Watching: 5% of the calorie goal (25 g at 2000), or AHA 25 g / 36 g; optional "10 g a meal" hint.
- Prediabetic: 25 g, labelled "a general default, there is no official prediabetes sugar limit; ask your doctor";
  own number encouraged.
- Diabetic: 25 g default, "use my own target" offered first, the hypo treatment flag, a note that carbs matter more.
- Wording: "Sugar targets are general guidance from [source], not medical advice. If you have diabetes or
  prediabetes, follow the plan from your doctor or dietitian. This app does not track blood glucose or dose insulin."

## Not sure
- 2025-2030 US guidelines give no daily number; summaries disagree on the children's age cutoff (10 or 11).
- The ADA 2027 nutrition text was not read.
- Other apps' default numbers come from forum posts.

## Sources
- WHO sugars guideline, March 2015: https://www.who.int/news/item/04-03-2015-who-calls-on-countries-to-reduce-sugars-intake-among-adults-and-children
- AHA added sugars: https://www.heart.org/en/healthy-living/healthy-eating/eat-smart/sugar/added-sugars
- NHS sugar page: https://www.nhs.uk/live-well/eat-well/food-types/how-does-sugar-in-our-diet-affect-our-health/
- ADA Standards of Care 2026, section 5: https://pmc.ncbi.nlm.nih.gov/articles/PMC12690188
- ADA 2027 release (2026-12-14): https://diabetes.org/newsroom/press-releases/american-diabetes-association-releases-standards-care-diabetes-2027
- Diabetes UK, sugar and diabetes: https://www.diabetes.org.uk/living-with-diabetes/eating/sugar-and-diabetes
- US guidelines 2025-2030 summaries: https://nutritionsource.hsph.harvard.edu/2026/01/09/dietary-guidelines-for-americans-2025-2030-progress-on-added-sugar-protein-hype-saturated-fat-contradictions/ ; https://www.aafp.org/pubs/afp/issues/2026/0700/practice-guidelines-dietary-guidelines.html
- CSPI on tracking apps: https://www.cspi.org/article/our-guide-food-tracking-apps

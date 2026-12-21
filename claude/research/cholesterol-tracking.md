# Cholesterol tracking research

Written 2026-12-20 from a research agent's web search. Owner's ask: what Big Skinny would need to track so someone eats
a healthy amount of cholesterol. Nothing built and no board card yet. Sits beside `sugar-tracking.md`.

## The short version
Today's guidelines care much more about saturated fat than about cholesterol in food. A useful tracker centres on
saturated fat, shows food cholesterol for information with only a soft line, and adds fiber and trans fat.
Profiles: General, Lowering LDL, Doctor's target (custom).

| What to track | Daily target | Profile | Source |
|---|---|---|---|
| Saturated fat | under 10% of calories: about 18 / 22 / 28 g at 1600 / 2000 / 2500 kcal | General | US guidelines 2025-2030; WHO 2023 |
| Saturated fat (UK option) | 30 g men, 20 g women | General (UK) | NHS |
| Saturated fat | 5-6% of calories: about 11 / 13 / 17 g | Lowering LDL | AHA / ACC |
| Trans fat | as low as possible, under 1% of calories (about 2 g) | All | WHO 2023 (NHS: about 5 g at most) |
| Food cholesterol | no fixed limit ("as low as possible"); soft note above 300 mg | General | AHA 2019 advisory |
| Food cholesterol | under 200 mg (older guidance) | Lowering LDL | NLA 2015, old NCEP TLC diet |
| Total fiber | 14 g per 1000 kcal: about 22 / 28 / 35 g | All | ACC 2025 |
| Soluble fiber | 5-10 g, or 3 g oat or barley beta-glucan | Lowering LDL (checkbox) | NLA 2023; HEART UK |
| Plant sterols / stanols | about 2 g (1.5-3 g, nothing gained above 3 g) | Lowering LDL (checkbox) | NLA 2023; HEART UK; BHF |

Fat is 9 kcal a gram, so 10% of 2000 kcal is about 22 g.

## Cholesterol in food
- The old 300 mg a day limit left the US guidelines in 2015; the wording is now "as low as possible without
  compromising the nutritional adequacy of the diet". US labels still use 300 mg as the Daily Value.
- AHA 2019: healthy people can eat up to about one egg a day (older people with normal cholesterol, two), with a
  caveat for high blood cholesterol, diabetes or heart-failure risk.
- Food cholesterol does raise LDL a little (roughly 2-5 mg/dL per extra 100 mg a day, varies a lot by person; the
  agent's figure from memory, not re-checked). Most high-cholesterol foods are also high in saturated fat; eggs and
  shrimp are the exceptions.

## What lowers LDL more
- Saturated fat is the main driver. Down to 5-6% of calories lowers LDL about 11-13 mg/dL. Swapping it for unsaturated
  fat (olive or rapeseed oil, nuts, oily fish) beats cutting total fat.
- Trans fat: as little as possible; little of it left in US and UK food.
- Soluble fiber 5-10 g a day: LDL about 5-10% lower.
- Plant sterols about 2 g a day: LDL about 5-10% lower; nearly all from fortified spreads, yogurts and drinks. BHF:
  no proof yet that they cut heart attacks.
- The "Portfolio" diet (sterols, soluble fiber, nuts, soy) can lower LDL by up to 35%; the steps add up.

## Labels and food data
- US label: cholesterol mg, saturated fat, trans fat, total fiber. Soluble fiber rarely listed.
- UK / EU label: saturates and fibre (fibre optional in the EU); no cholesterol and no trans fat line.
- So saturated fat works everywhere; cholesterol and trans fat work from US labels and USDA-style data but are often
  missing for UK foods; soluble fiber and sterols cannot come from labels, so use yes/no daily checkboxes ("oats,
  barley or beans today", "sterol product today").

## Profiles
1. **General healthy:** saturated fat under 10% of calories (or UK 30 g / 20 g), trans fat about 2 g or less, fiber
   14 g per 1000 kcal, cholesterol shown with a soft note above 300 mg.
2. **Lowering LDL / watching cholesterol:** saturated fat 6% of calories, cholesterol under 200 mg, the fiber target
   plus the soluble fiber and sterol checkboxes.
3. **Doctor's target:** the user types their own saturated fat grams and cholesterol mg. Suggested for familial
   hypercholesterolaemia, LDL 190 mg/dL or more, diabetes, or heart disease: these usually need medicine and a
   clinician's plan; no FH-specific diet numbers were found beyond profile 2.

## Wording
"For general information only, not medical advice. Diet alone may not lower cholesterol enough. If you have high
cholesterol, familial hypercholesterolaemia, diabetes or heart disease, use the target your doctor or dietitian gives
you, and do not change medicines based on this app. Ask your doctor before using plant sterol products if you take
cholesterol medicine."

## Other apps
MyFitnessPal: 300 mg cholesterol goal and an automatic saturated fat limit (user reports). Cronometer: official
reference values, custom saturated fat and cholesterol limits. Lose It!: tracks both, goals in Premium (from memory).
None has a cholesterol profile.

## Smallest useful set (the agent's recommendation)
1. Saturated fat grams, the main number, from the calorie goal (10% general, 6% LDL profile).
2. Cholesterol mg shown, soft warning at 300 (general) or 200 (LDL profile).
3. Fiber grams at 14 g per 1000 kcal.
4. Trans fat grams, shown only with a soft warning above 2 g.
5. LDL profile only: the two daily checkboxes.
6. A doctor's target override on every number.

## Where sources disagree
- Saturated fat when lowering LDL: AHA 5-6%; ACC 2025 quotes AHA / NLA as under 7%; old TLC under 7%.
- The 200 mg cholesterol figure is from older NLA 2015 / TLC guidance; NLA 2023 only says "reduce".
- Trans fat: WHO about 2 g, NHS about 5 g.
- US 2025-2030 kept the 10% saturated fat limit, but ACC, Harvard and Stanford say its food advice (butter, tallow,
  full-fat dairy) clashes with it.
- Not read: the full US 2025-2030 PDF, the ESC/EAS 2019 lifestyle table, EFSA.

## Sources
- ACC review of US guidelines 2025-2030 (2026-01-27): https://www.acc.org/Latest-in-Cardiology/Articles/2026/01/27/16/22/How-Do-the-2025-2030-Dietary-Guidelines-For-Americans-Measure-Up-For-Cardiovascular-Health
- Harvard on US guidelines 2025-2030: https://nutritionsource.hsph.harvard.edu/2026/01/09/dietary-guidelines-for-americans-2025-2030-progress-on-added-sugar-protein-hype-saturated-fat-contradictions/
- AHA dietary cholesterol (2019 advisory, 2023 news): https://www.heart.org/en/news/2023/08/25/heres-the-latest-on-dietary-cholesterol
- AHA saturated fat: https://www.heart.org/en/healthy-living/healthy-eating/eat-smart/fats/saturated-fats
- ACC, diet for high LDL (2025-07): https://www.acc.org/Latest-in-Cardiology/Articles/2025/07/01/01/Prioritizing-Health-Dietary-Approaches-For-Elevated-LDL-C
- NLA nutrition for dyslipidemia (2023): https://pubmed.ncbi.nlm.nih.gov/37271600/
- AHA/ACC cholesterol guideline 2018: https://pubmed.ncbi.nlm.nih.gov/30586774/
- WHO saturated and trans fat guideline (2023-07): https://www.who.int/publications/i/item/9789240073630
- NHS fats: https://www.nhs.uk/live-well/eat-well/food-types/different-fats-nutrition/
- HEART UK cholesterol-lowering foods: https://www.heartuk.org.uk/healthy-living/cholesterol-lowering-foods
- BHF on sterols: https://www.bhf.org.uk/informationsupport/heart-matters-magazine/medical/ask-the-experts/stanols-and-sterols
- Cronometer targets: https://support.cronometer.com/hc/en-us/articles/360060119292-Edit-Macronutrient-Targets

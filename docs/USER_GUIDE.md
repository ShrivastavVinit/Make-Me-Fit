# Make Me Fit — User Guide

> Your personalised fitness plan generator on ServiceNow

---

## Table of Contents

1. [Welcome](#1-welcome)
2. [Getting Access](#2-getting-access)
3. [Navigating to the App](#3-navigating-to-the-app)
4. [Creating Your Fitness Plan](#4-creating-your-fitness-plan)
5. [Understanding Your Results](#5-understanding-your-results)
6. [Reading Your Meal Plan](#6-reading-your-meal-plan)
7. [Reading Your Workout Plan](#7-reading-your-workout-plan)
8. [Downloading Your Meal Plan](#8-downloading-your-meal-plan)
9. [Viewing Your History](#9-viewing-your-history)
10. [FAQ](#10-faq)
11. [Disclaimer](#11-disclaimer)

---

## 1. Welcome

**Make Me Fit** is a ServiceNow application that creates a personalised 7-day fitness plan based on your body metrics and goals. Simply enter your details, and the app will calculate your daily calorie needs and generate:

- 📊 **Calorie targets** — your BMR, maintenance, and goal-adjusted daily calories
- 🥗 **7-day meal plan** — breakfast, lunch, snack, and dinner with macronutrient breakdowns
- 💪 **7-day workout plan** — structured exercise routines tailored to your goal
- 📄 **Downloadable PDF** — save your meal plan for offline reference

> ⚠️ **Important:** This app provides **general fitness guidance only** and is not a substitute for professional medical or nutritional advice. Always consult a qualified healthcare provider before starting any diet or exercise programme. See the [full disclaimer](#11-disclaimer) at the bottom of this guide.

---

## 2. Getting Access

To use Make Me Fit, you need the **Make Me Fit User** role (`x_1137390_make_me.user`).

### How to Request Access

1. Contact your **ServiceNow administrator**.
2. Ask them to assign you the role: **`x_1137390_make_me.user`**
3. Once the role is granted, you can access the app immediately — no restart or sign-out required.

If you are an administrator, you can assign the role yourself:

1. Navigate to **User Administration → Users**.
2. Find the user record.
3. In the **Roles** related list, click **Edit**.
4. Add **`x_1137390_make_me.user`**.
5. Click **Save**.

---

## 3. Navigating to the App

There are two ways to reach Make Me Fit:

### Option A: Application Navigator

1. In the ServiceNow platform, look at the **left sidebar** (Application Navigator).
2. Search for **"Make Me Fit"**.
3. Under the **Make Me Fit** application menu, click **"New Plan"**.

### Option B: Direct URL

Open this URL in your browser:

```
https://dev316227.service-now.com/x_1137390_make_me_make_me_fit.do
```

The app opens in a full-page view with a dark theme.

---

## 4. Creating Your Fitness Plan

When you open the app, you'll see the **New Plan** form. Fill in each field and click **Generate My Plan**.

### Field-by-Field Guide

| Field | What It Means | Valid Range | Required? |
|---|---|---|---|
| **Age** | Your current age in years | 13–100 | ✅ Yes |
| **Gender** | Your biological sex (used for BMR calculation) | Male or Female | ✅ Yes |
| **Height** | Your height in centimetres | 100–250 cm | ✅ Yes |
| **Weight** | Your body weight in kilograms | 30–300 kg | ✅ Yes |
| **Body Fat %** | Your estimated body fat percentage (if known) | 3–60% | ❌ Optional |
| **Meal Preference** | Your dietary preference for meal suggestions | Vegetarian, Non-Vegetarian, or Both | ✅ Yes |
| **Goal** | What you want to achieve | Fat Loss, Muscle Build, or Weight Gain | ✅ Yes |

### Field Details

#### Age
Enter your age as a whole number. The app uses this in the BMR (Basal Metabolic Rate) formula — metabolic rate decreases with age.

#### Gender
Choose **Male** or **Female**. This affects the BMR calculation, as the Mifflin-St Jeor formula uses different constants for each biological sex.

#### Height (cm)
Enter your height in **centimetres**. If you know your height in feet/inches, here are some common conversions:

| Feet & Inches | Centimetres |
|---|---|
| 5'0" | 152 cm |
| 5'4" | 163 cm |
| 5'8" | 173 cm |
| 6'0" | 183 cm |
| 6'2" | 188 cm |

#### Weight (kg)
Enter your weight in **kilograms**. If you know your weight in pounds, divide by 2.205. For example:
- 150 lbs ≈ 68 kg
- 180 lbs ≈ 82 kg
- 200 lbs ≈ 91 kg

#### Body Fat % (Optional)
If you know your body fat percentage, enter it here. This field is recorded with your profile but does not currently affect the calorie calculation. Typical ranges:

| Category | Men | Women |
|---|---|---|
| Athletic | 6–13% | 14–20% |
| Fit | 14–17% | 21–24% |
| Average | 18–24% | 25–31% |

#### Meal Preference
- **Vegetarian** — only plant-based meals (no meat or fish)
- **Non-Vegetarian** — includes meat, fish, and eggs
- **Both** — mix of vegetarian and non-vegetarian options

#### Goal
- **Fat Loss** — creates a calorie deficit to support weight loss; workouts include cardio conditioning
- **Muscle Build** — adds a moderate calorie surplus; workouts follow a Push/Pull/Legs split
- **Weight Gain** — adds a larger calorie surplus; workouts focus on heavy compound lifts

### Submitting the Form

1. Fill in all required fields.
2. Click **Generate My Plan**.
3. The app validates your inputs — if anything is wrong, you'll see a red error message under the field.
4. The button shows a spinner while your plan is being generated.
5. Once complete, you're taken to the **Results** page.

---

## 5. Understanding Your Results

After generating your plan, you'll see three coloured cards at the top of the results page:

### Metric Cards

| Metric | What It Means |
|---|---|
| **BMR** (Basal Metabolic Rate) | The number of calories your body burns at complete rest — just to keep your organs functioning, breathe, and maintain body temperature. Think of it as your "survival" calorie need. |
| **Maintenance Calories** | Your BMR multiplied by an activity factor (1.55 for moderate activity). This is roughly how many calories you burn in a normal day including movement and exercise. |
| **Target Calories** | Your daily calorie goal, adjusted for your chosen goal. For fat loss, this is below maintenance (deficit). For muscle building or weight gain, this is above maintenance (surplus). |

### How Target Calories Are Calculated

```
Target = Maintenance Calories + Goal Adjustment
```

| Goal | Adjustment |
|---|---|
| Fat Loss | −350 kcal |
| Muscle Build | +300 kcal |
| Weight Gain | +400 kcal |

If the target would fall below a safe minimum (1,500 kcal for males, 1,200 kcal for females), it is raised to that minimum. You'll see a warning indicator if this happens.

---

## 6. Reading Your Meal Plan

Below the metrics, you'll find a tabbed view. Click the **Meal Plan** tab to see your 7-day meal plan.

### Structure

Each day includes meals arranged by time of day:

| Meal Slot | When |
|---|---|
| **Breakfast** | Morning |
| **Lunch** | Midday |
| **Snack** | Afternoon |
| **Dinner** | Evening |
| **Pre-Workout** | Before exercise *(muscle build goal only)* |
| **Post-Workout** | After exercise *(muscle build goal only)* |

### Reading the Table

Each meal row shows:

| Column | Description |
|---|---|
| **Meal** | The name of the dish (e.g. "Grilled Chicken Breast with Rice") |
| **Type** | When to eat it (breakfast, lunch, etc.) |
| **Calories** | Kilocalories for this meal, scaled to fit your daily target |
| **Protein** | Grams of protein |
| **Carbs** | Grams of carbohydrates |
| **Fat** | Grams of fat |

At the bottom of each day, you'll see the **daily totals** for all macronutrients.

### Understanding Macros

| Macro | What It Does | Good Sources |
|---|---|---|
| **Protein** | Builds and repairs muscle tissue | Chicken, fish, eggs, legumes, tofu |
| **Carbohydrates** | Primary energy source for the body and brain | Rice, bread, pasta, fruits, oats |
| **Fat** | Supports hormone production and nutrient absorption | Nuts, avocado, olive oil, cheese |

### Tips

- Meals are **suggestions** — feel free to swap similar items.
- Portion sizes are scaled to match your calorie target, not standard servings.
- If you selected "Vegetarian", all meals will be plant-based.
- The same meal may appear on different days — this is normal and intentional for consistency.

---

## 7. Reading Your Workout Plan

Click the **Workout Plan** tab to see your 7-day exercise routine.

### Plan Structure by Goal

| Goal | Split Type | Days |
|---|---|---|
| **Fat Loss** | Upper Body / Lower Body alternating | 6 training + 1 rest |
| **Muscle Build** | Push / Pull / Legs (repeated twice) | 6 training + 1 rest |
| **Weight Gain** | Push / Pull / Legs — Heavy (repeated twice) | 6 training + 1 rest |

### Reading the Exercise Table

Each training day lists exercises with these columns:

| Column | Description |
|---|---|
| **Exercise** | The name of the movement (e.g. "Barbell Bench Press") |
| **Sets** | How many times to perform the exercise |
| **Reps** | How many repetitions per set (e.g. "8-10" means 8 to 10 reps) |
| **Rest** | Seconds to rest between sets |
| **Notes** | Warmup, cooldown, or technique tips |

### Day 7 — Rest Day

Day 7 is always a rest and recovery day. The suggestion is light walking or yoga (20–30 minutes) to stay active while allowing your muscles to recover.

### Tips

- **Warm up** before every session — 5–10 minutes of light cardio or dynamic stretching.
- **Cool down** after every session — 5 minutes of stretching.
- If an exercise is unfamiliar, search for it online or ask a trainer for guidance.
- Adjust weights so that the last 1–2 reps of each set feel challenging but achievable.

---

## 8. Downloading Your Meal Plan

You can save your meal plan as a PDF for offline use.

### Steps

1. On the **Results** page, click the **📄 Download Meal Plan** button.
2. Your browser's **print dialog** will appear.
3. Change the **destination** to **"Save as PDF"** (the wording varies by browser).
4. Click **Save** or **Print**.
5. The PDF is saved to your downloads folder.

### What's Included in the PDF

- ✅ Your 7-day meal plan with all macronutrient details
- ✅ Daily calorie and macro totals
- ❌ Workout plan (not included — this is meal-plan only)
- ❌ Navigation and buttons (hidden in print)

### Browser Tips

| Browser | How to Save as PDF |
|---|---|
| **Chrome** | Destination → "Save as PDF" |
| **Edge** | Printer → "Microsoft Print to PDF" or "Save as PDF" |
| **Firefox** | Destination → "Save to PDF" |
| **Safari** | Bottom-left dropdown → "Save as PDF" |

---

## 9. Viewing Your History

Every time you generate and save a plan, it's stored on your profile. You can review past plans at any time.

### How to View History

1. Click **"My Plans"** (or **"History"**) in the top navigation bar.
2. You'll see a list of your past plans, showing:
   - **Goal** (Fat Loss, Muscle Build, or Weight Gain)
   - **BMR** and **Target Calories** at the time of creation
   - **Date created**
3. Click on any plan to see the full results — meal plan, workout plan, and metrics.

### Notes

- Plans are listed **newest first**.
- Up to **25 plans** are shown. If you've created more, older plans will not appear in this list (but they still exist in the system).
- Viewing a past plan **regenerates** the meal and workout plans using the original inputs. If the system properties (e.g., calorie deltas) have changed since you created the plan, the regenerated metrics may differ slightly.

---

## 10. FAQ

### Q: Is this app a replacement for a nutritionist or personal trainer?
**No.** Make Me Fit provides general guidance based on well-known formulas. For personalised medical or dietary advice, consult a qualified professional.

### Q: Why are my target calories different from what I expected?
The app uses the **Mifflin-St Jeor equation** with a moderate activity factor (1.55). Your actual needs may differ based on your specific activity level, metabolism, medical conditions, and other factors.

### Q: Can I change the activity factor?
Not directly from the app. The activity factor is a system property managed by administrators. If you need it changed, contact your admin.

### Q: Why is there a minimum calorie limit?
For health safety, the app never recommends below **1,500 kcal/day for males** or **1,200 kcal/day for females**. If your calculated target would fall below this, it's automatically raised to the minimum.

### Q: Can I edit a plan after creating it?
No. Plans are read-only once created. To try different settings, simply create a new plan with updated inputs.

### Q: Why do I see the same meals repeated?
The meal plan uses a deterministic algorithm — given the same inputs, it produces the same output. Different days may share some meals. The plan prioritises meeting your calorie and macronutrient targets over maximum variety.

### Q: What does "Vegetarian" mean in this app?
Vegetarian meals exclude all meat and fish but may include dairy and eggs (lacto-ovo vegetarian). They do **not** exclude all animal products (i.e., this is not vegan).

### Q: Why doesn't my PDF include the workout plan?
The PDF export is designed for the meal plan only, as it's the most commonly referenced document during food preparation. The workout plan can be viewed on-screen at any time.

### Q: Can other people see my plans?
**No.** Your plans are private. Only you (and system administrators) can view your records.

### Q: The app shows "Access Denied" — what do I do?
You need the **Make Me Fit User** role. Ask your ServiceNow administrator to grant you the `x_1137390_make_me.user` role.

### Q: My height/weight is in imperial units — what do I do?
The app requires **metric units** (centimetres and kilograms). Use these conversions:
- **Height:** Multiply feet by 30.48, then add inches × 2.54
- **Weight:** Divide pounds by 2.205

---

## 11. Disclaimer

> **⚠️ IMPORTANT MEDICAL DISCLAIMER**
>
> The information provided by **Make Me Fit** is for **general informational and educational purposes only** and is not intended as, nor should it be considered, a substitute for professional medical advice, diagnosis, or treatment.
>
> **Always seek the advice of your physician, registered dietitian, or other qualified health provider** with any questions you may have regarding a medical condition, dietary changes, or exercise programme. Never disregard professional medical advice or delay in seeking it because of something you have read or received from this application.
>
> The calorie calculations, meal plans, and workout routines generated by this application are based on generalised formulas (Mifflin-St Jeor equation) and population-level assumptions. They **do not account for** individual medical conditions, medications, allergies, food intolerances, injuries, pregnancy, or other personal health factors.
>
> **Do not use this application if:**
> - You have a diagnosed eating disorder or history of disordered eating
> - You are pregnant or breastfeeding (without medical clearance)
> - You have a medical condition that requires a specialised diet
> - You are under 13 years of age
>
> **By using this application, you acknowledge that:**
> - All recommendations are general guidance only
> - You are solely responsible for your health decisions
> - The application developers and your organisation accept no liability for any health outcomes resulting from following the generated plans
> - You should consult a qualified professional before making significant changes to your diet or exercise routine
>
> If you experience any adverse symptoms while following a plan generated by this application, **stop immediately and seek medical attention**.

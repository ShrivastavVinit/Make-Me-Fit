# Make Me Fit — Developer Guide

> **Scope:** `x_1137390_make_me` · **SDK:** Fluent 4.14.2 · **Instance:** dev316227.service-now.com

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Getting Started](#2-getting-started)
3. [Data Model](#3-data-model)
4. [Security Architecture](#4-security-architecture)
5. [Server-Side Modules](#5-server-side-modules)
6. [Business Rule](#6-business-rule)
7. [Script Include](#7-script-include)
8. [REST API](#8-rest-api)
9. [System Properties](#9-system-properties)
10. [Client Architecture](#10-client-architecture)
11. [UI Components](#11-ui-components)
12. [Theming](#12-theming)
13. [PDF Export](#13-pdf-export)
14. [Assumptions & Deviations](#14-assumptions--deviations)
15. [Testing](#15-testing)
16. [Known Limitations](#16-known-limitations)

---

## 1. Project Overview

**Make Me Fit** is a scoped ServiceNow application that generates personalised fitness plans. Users enter body metrics and a goal; the server calculates calorie targets using the Mifflin-St Jeor equation, then generates a 7-day meal plan and 6-day workout routine. A dark-themed React UI Page renders the form, results, and plan history.

### Architecture Diagram

```mermaid
graph TD
    subgraph Client ["Client (UI Page — React 18)"]
        UI[React SPA<br/>app.tsx]
        API[API Service<br/>services/api.ts]
    end

    subgraph Platform ["ServiceNow Platform"]
        REST[Scripted REST API<br/>v1/make_me_fit]
        BR[Business Rule<br/>validate-and-calculate]
        SI[Script Include<br/>FitnessEngine]
        TBL[(Table<br/>fit_profile)]
        PROP[System Properties]
    end

    subgraph ServerModules ["Server Modules (TypeScript)"]
        BMR[calc/bmr.ts]
        CAL[calc/calories.ts]
        VAL[calc/validation.ts]
        MP[plans/meal-plan.ts]
        WP[plans/workout-plan.ts]
        MC[plans/meal-catalog.ts]
        SAN[util/sanitize.ts]
        RES[util/response.ts]
    end

    UI -->|fetch| API
    API -->|HTTP| REST
    REST --> VAL --> SAN
    REST --> CAL --> BMR
    REST --> MP --> MC
    REST --> WP
    REST --> RES
    REST --> PROP
    REST -->|GlideRecord| TBL
    BR --> BMR
    BR --> SAN
    BR --> PROP
    BR -->|sets computed cols| TBL
    SI --> BMR
    SI --> PROP
```

### File Structure

```
src/
├── client/          # React UI Page (SPA)
│   ├── components/  # 11 React components
│   ├── services/    # REST API client
│   ├── styles/      # theme.css + print.css
│   └── utils/       # field helpers + client-side validation
├── fluent/          # Fluent DSL metadata definitions
│   ├── acls/        # Table + field ACLs
│   ├── business-rules/
│   ├── navigation/  # App menu + module
│   ├── properties/  # 6 system properties
│   ├── rest-apis/   # Scripted REST API + REST ACL
│   ├── roles/       # user + admin roles
│   ├── script-includes/
│   ├── tables/      # Table + form layout
│   └── ui-pages/    # UI Page registration
└── server/          # Server-side TypeScript / JS
    ├── api/         # REST endpoint handlers
    ├── business-rules/
    ├── calc/        # BMR, calories, validation
    ├── plans/       # Meal + workout generators
    ├── script-includes/
    └── util/        # Sanitization + response helpers
```

---

## 2. Getting Started

### Prerequisites

| Requirement | Version |
|---|---|
| ServiceNow Instance | Washington DC or later |
| Now SDK | 4.14.2 |
| Node.js | 18+ |
| `now-cli` | Installed globally |

### Authentication

The Now SDK authenticates against your instance via `now-cli`:

```bash
now-cli login --host https://dev316227.service-now.com
```

### Build & Deploy

```bash
# Install dependencies
npm install

# Type generation for Fluent IDs
npm run types

# Build the application
npm run build

# Deploy to instance
npm run deploy
```

### Key URLs

| Resource | URL |
|---|---|
| UI Page | `https://dev316227.service-now.com/x_1137390_make_me_make_me_fit.do` |
| REST API base | `https://dev316227.service-now.com/api/x_1137390_make_me/v1/make_me_fit` |
| Table list | `https://dev316227.service-now.com/x_1137390_make_me_fit_profile_list.do` |

---

## 3. Data Model

### Table: `x_1137390_make_me_fit_profile`

**Label:** Fitness Profile · **Display column:** `user` · **Web Service Access:** Enabled

| Column | Type | Label | Mandatory | Read-only | Default | Choices |
|---|---|---|---|---|---|---|
| `user` | Reference → `sys_user` | User | ✅ | — | `javascript:gs.getUserID()` | — |
| `age` | Integer | Age | ✅ | — | — | — |
| `gender` | String (choice) | Gender | ✅ | — | — | `male` → Male, `female` → Female |
| `height` | Integer | Height (cm) | ✅ | — | — | — |
| `weight` | Integer | Weight (kg) | ✅ | — | — | — |
| `fat_percentage` | Decimal | Body Fat % | — | — | — | — |
| `meal_preference` | String (choice) | Meal Preference | ✅ | — | — | `veg` → Vegetarian, `non_veg` → Non-Vegetarian, `both` → Both |
| `goal` | String (choice) | Goal | ✅ | — | — | `fat_loss` → Fat Loss, `muscle_build` → Muscle Build, `gain` → Weight Gain |
| `bmr` | Integer | BMR (kcal) | — | ✅ | — | — |
| `maintenance_calories` | Integer | Maintenance Calories (kcal) | — | ✅ | — | — |
| `target_calories` | Integer | Target Calories (kcal) | — | ✅ | — | — |
| `plan_version` | String (20) | Plan Version | — | — | — | — |

### Constraints

- All choice fields use `dropdown_without_none` (no empty option).
- Computed fields (`bmr`, `maintenance_calories`, `target_calories`) are set by the business rule on insert/update.
- The `user` field defaults to the current user via server-side JavaScript.

---

## 4. Security Architecture

### Roles

| Role | System Name | Description | Contains |
|---|---|---|---|
| **User** | `x_1137390_make_me.user` | End user of Make Me Fit | — |
| **Admin** | `x_1137390_make_me.admin` | Administrator of Make Me Fit | `user` role |

### Table ACLs — `x_1137390_make_me_fit_profile`

| Operation | Required Role | Row-Level Script | Admin Override |
|---|---|---|---|
| **Create** | `user` | — | ✅ |
| **Read** | `user` | `answer = (current.user == gs.getUserID());` | ✅ |
| **Write** | `user` | `answer = (current.user == gs.getUserID());` | ✅ |
| **Delete** | `admin` | — | ✅ |

**Key point:** Read and write ACLs enforce row-level ownership — users can only see and edit their own records. Admins bypass this check.

### Field ACLs — Computed Fields

The computed fields `bmr`, `maintenance_calories`, and `target_calories` are protected:

| Field | Read | Write |
|---|---|---|
| `bmr` | `user` role (admin override ✅) | **Denied to everyone** (`answer = false;`, no admin override) |
| `maintenance_calories` | `user` role (admin override ✅) | **Denied to everyone** (`answer = false;`, no admin override) |
| `target_calories` | `user` role (admin override ✅) | **Denied to everyone** (`answer = false;`, no admin override) |

This ensures computed fields can only be set by the server (business rule), never by a user directly.

### REST API ACL

| Type | Name | Operation | Role | Condition |
|---|---|---|---|---|
| `rest_endpoint` | `make_me_fit` | Execute | `user` | `user_is_authenticated` |

All REST endpoints require authentication and the `user` role.

---

## 5. Server-Side Modules

### 5.1 `calc/bmr.ts` — BMR Calculator

Implements the **Mifflin-St Jeor equation**:

```
BMR = 10 × weight(kg) + 6.25 × height(cm) - 5 × age(years) + modifier
```

| Gender | Modifier |
|---|---|
| Male | +5 |
| Female | -161 |

**Function:** `calculateBmr(gender, weight, height, age): number`

- **Parameters:** All primitive types. Gender is `'male'` or `'female'`.
- **Returns:** Rounded integer (kcal/day).
- **Dependencies:** None (pure function).

**Test Vectors:**

| Gender | Age | Height | Weight | Expected BMR |
|---|---|---|---|---|
| Male | 30 | 180 cm | 80 kg | 1780 kcal |
| Female | 25 | 165 cm | 60 kg | 1345 kcal |

### 5.2 `calc/calories.ts` — Calorie Target Calculator

Builds on BMR to produce the full calorie pipeline:

```mermaid
flowchart LR
    A[BMR] -->|× activityFactor| B[Maintenance Calories]
    B -->|+ delta| C[Raw Target]
    C -->|clamp to floor| D[Target Calories]
```

**Function:** `calculateCalories(params: CalorieParams): CalorieResult`

**CalorieParams:**

| Field | Type | Description |
|---|---|---|
| `gender` | string | `'male'` / `'female'` |
| `weight` | number | kg |
| `height` | number | cm |
| `age` | number | years |
| `activityFactor` | number | Multiplier (default 1.55 = moderate activity) |
| `delta` | number | Calorie adjustment (negative for deficit) |
| `minCalories` | number | Absolute floor (never go below this) |

**CalorieResult:**

| Field | Type | Description |
|---|---|---|
| `bmr` | number | From `calculateBmr()` |
| `maintenanceCalories` | number | `round(bmr × activityFactor)` |
| `targetCalories` | number | `max(maintenance + delta, minCalories)` |
| `warnings` | string[] | Contains `'CALORIE_FLOOR_APPLIED'` when floor was hit |

### 5.3 `calc/validation.ts` — Server-Side Validation

**Function:** `validateProfile(data: any): ValidationResult`

Returns `{ valid: boolean, errors: Record<string, string> }`.

| Field | Rule | Error Message |
|---|---|---|
| *(body itself)* | Must be a non-null object | `Request body must be a JSON object` |
| `age` | Integer, 10–100 | `Age must be an integer between 10 and 100` |
| `gender` | Must be `'male'` or `'female'` | `Gender must be 'male' or 'female'` |
| `height` | Integer, 100–250 cm | `Height must be an integer between 100 and 250 cm` |
| `weight` | Integer, 30–300 kg | `Weight must be an integer between 30 and 300 kg` |
| `fat_percentage` | Optional; if provided: 3–60 | `Body fat percentage must be between 3 and 60` |
| `meal_preference` | Must be `'veg'`, `'non_veg'`, or `'both'` | `Meal preference must be 'veg', 'non_veg', or 'both'` |
| `goal` | Must be `'fat_loss'`, `'muscle_build'`, or `'gain'` | `Goal must be 'fat_loss', 'muscle_build', or 'gain'` |

All string inputs are sanitised via `sanitize()` before validation.

### 5.4 `plans/meal-catalog.ts` — Meal Database

An in-memory array of `Meal` objects. Each meal has:

| Field | Type | Description |
|---|---|---|
| `name` | string | Human-readable name |
| `type` | MealType | `breakfast`, `lunch`, `snack`, `dinner`, `pre_workout`, `post_workout` |
| `calories` | number | kcal per serving |
| `protein` | number | grams |
| `carbs` | number | grams |
| `fat` | number | grams |
| `tags` | DietTag[] | `'veg'`, `'non_veg'`, or `'both'` |

**Catalog size:** ~39 meals across 6 meal types.

**How to extend:** Add a new object to the `mealCatalog` array with valid `MealType` and `DietTag` values. The meal plan generator will automatically pick it up.

### 5.5 `plans/meal-plan.ts` — Meal Plan Generator

**Function:** `generateMealPlan({ targetCalories, mealPreference, goal }): MealPlanDay[]`

**Algorithm:**

1. **Filter** catalog by diet preference (`'both'` → all meals; otherwise only matching tags).
2. **Determine slots:** Core slots = `[breakfast, lunch, snack, dinner]`. For `muscle_build` goal, adds `[pre_workout, post_workout]`.
3. **Budget allocation** per slot (% of target calories):

   | Slot | With Workout Slots | Without |
   |---|---|---|
   | Breakfast | 25% | 25% |
   | Lunch | 30% | 30% |
   | Snack | 10% | 15% |
   | Dinner | 30% | 30% |
   | Pre-workout | 2.5% | — |
   | Post-workout | 2.5% | — |

4. **Pick** a meal per slot using deterministic indexing: `(dayIndex × 7 + slotIndex × 3) % candidates.length`.
5. **Scale** each picked meal's macros proportionally to match the calorie budget for that slot.
6. **Last slot** receives the remainder calories to keep the daily total within ±5%.
7. **Repeat** for 7 days.

**Macro splits** (defined but applied structurally via slot budgets):

| Goal | Protein | Carbs | Fat |
|---|---|---|---|
| `fat_loss` | 35% | 30% | 35% |
| `muscle_build` | 35% | 30% | 35% |
| `gain` | 25% | 50% | 25% |

### 5.6 `plans/workout-plan.ts` — Workout Plan Generator

**Function:** `generateWorkoutPlan(goal: string): WorkoutDay[]`

Produces a **7-day plan** (6 training + 1 rest day) based on goal:

| Goal | Split | Key Feature |
|---|---|---|
| `fat_loss` | Upper / Lower × 3 | HIIT Conditioning Finisher after each session |
| `muscle_build` | Push / Pull / Legs × 2 | Standard hypertrophy rep ranges (8–12) |
| `gain` | Push / Pull / Legs × 2 (heavy) | Higher sets, lower reps (3–6), longer rest (120–180s) |

**Exercise structure:**

```typescript
interface Exercise {
    name: string;      // e.g. 'Barbell Bench Press'
    sets: number;      // e.g. 4
    reps: string;      // e.g. '8-10'
    restSec: number;   // seconds between sets
    notes?: string;    // warmup/cooldown notes
}
```

**Day 7** is always Rest & Recovery with a single "Light Walking or Yoga" entry.

### 5.7 `util/sanitize.ts` — Sanitization Utilities

| Function | Signature | Description |
|---|---|---|
| `sanitize(input)` | `string → string` | Strips HTML tags and control characters (U+0000–001F, 007F–009F), preserving newlines/tabs. Trims whitespace. |
| `safeInt(val, fallback)` | `unknown, number → number` | Parses to integer via `parseInt`. Returns `fallback` for null/undefined/empty/non-finite. |
| `safeFloat(val, fallback)` | `unknown, number → number` | Parses to float via `parseFloat`. Returns `fallback` for null/undefined/empty/non-finite. |

All functions are pure — no Glide dependencies.

### 5.8 `util/response.ts` — REST Response Helpers

Produces a consistent JSON envelope for all REST endpoints.

**`success(response, data, statusCode = 200)`**

```json
{
    "status": "success",
    "data": { ... }
}
```

**`error(response, code, message, statusCode, fields?)`**

```json
{
    "status": "error",
    "error": {
        "code": "VALIDATION_ERROR",
        "message": "Input validation failed",
        "fields": {
            "age": "Age must be an integer between 10 and 100"
        }
    }
}
```

---

## 6. Business Rule

**Name:** Validate and Calculate Fitness Metrics
**File:** `src/fluent/business-rules/validate-calculate.now.ts` → `src/server/business-rules/validate-and-calculate.ts`

| Setting | Value |
|---|---|
| Table | `x_1137390_make_me_fit_profile` |
| When | **Before** |
| Actions | Insert, Update |
| Order | 100 |

### What It Does

1. **Validates** field ranges (same rules as `calc/validation.ts`):
   - Age 10–100, gender in `[male, female]`, height 100–250, weight 30–300
   - Goal in `[fat_loss, muscle_build, gain]`, meal preference in `[veg, non_veg, both]`
   - On failure: `gs.addErrorMessage(...)` + `current.setAbortAction(true)` → insert/update is aborted.

2. **Calculates** metrics:
   - Calls `calculateBmr()` with the record's field values.
   - Reads system properties for `activityFactor`, `delta`, and `minCalories`.
   - Computes `maintenanceCalories = round(bmr × activityFactor)`.
   - Computes `targetCalories = max(maintenance + delta, minCalories)`.

3. **Sets computed columns** on `current`:
   - `bmr`, `maintenance_calories`, `target_calories`, `plan_version` (always `'1.0.0'`).

---

## 7. Script Include

**Name:** `FitnessEngine`
**File:** `src/server/script-includes/fitness-engine.js`
**Accessible From:** Public (cross-scope)

### Public Methods

| Method | Parameters | Returns | Description |
|---|---|---|---|
| `calculate(profile)` | `{ gender, weight, height, age, goal }` | `{ bmr, maintenanceCalories, targetCalories, warnings }` | Full calorie calculation using Mifflin-St Jeor + system properties |
| `generateMealPlan(params)` | `{ targetCalories, mealPreference, goal }` | `MealPlanDay[]` | Delegates to compiled meal-plan module via `require()` |
| `generateWorkoutPlan(goal)` | `string` | `WorkoutDay[]` | Delegates to compiled workout-plan module via `require()` |

### Cross-Scope Usage Example

```javascript
var engine = new x_1137390_make_me.FitnessEngine();
var result = engine.calculate({
    gender: 'male', weight: 80, height: 180, age: 30, goal: 'fat_loss'
});
gs.info('BMR: ' + result.bmr);
```

**Note:** `generateMealPlan` and `generateWorkoutPlan` use `require()` to load compiled modules. If the modules are not built, they return empty arrays and log a warning.

---

## 8. REST API

**Base URL:** `/api/x_1137390_make_me/v1/make_me_fit`
**Authentication:** Session cookie (`X-UserToken: {g_ck}`) or Basic Auth
**Content-Type:** `application/json`
**ACL:** Requires `x_1137390_make_me.user` role + authenticated session

### 8.1 POST `/plan` — Preview Plan

Generates a plan preview without persisting a profile record.

**Request Body:**

```json
{
    "age": 30,
    "gender": "male",
    "height": 180,
    "weight": 80,
    "fat_percentage": 20,
    "meal_preference": "both",
    "goal": "fat_loss"
}
```

**Success Response (200):**

```json
{
    "status": "success",
    "data": {
        "schemaVersion": 1,
        "disclaimer": "General guidance only, not medical advice. Consult a professional.",
        "metrics": {
            "bmr": 1780,
            "maintenanceCalories": 2759,
            "targetCalories": 2409,
            "warnings": []
        },
        "mealPlan": [ ... ],
        "workoutPlan": [ ... ]
    }
}
```

### 8.2 POST `/profile` — Create Profile

Creates a profile record, calculates metrics, and returns the generated plan.

**Request Body:** Same as `/plan`.

**Success Response (201):**

```json
{
    "status": "success",
    "data": {
        "sys_id": "abc123def456...",
        "schemaVersion": 1,
        "disclaimer": "...",
        "metrics": { ... },
        "mealPlan": [ ... ],
        "workoutPlan": [ ... ]
    }
}
```

### 8.3 GET `/profile` — List Profiles

Returns the current user's profiles (newest first, max 25).

**Success Response (200):**

```json
{
    "status": "success",
    "data": {
        "profiles": [
            {
                "sys_id": "abc123...",
                "goal": "fat_loss",
                "bmr": 1780,
                "target_calories": 2409,
                "plan_version": "1.0.0",
                "created_on": "2026-11-15 10:30:00"
            }
        ],
        "count": 1,
        "limit": 25
    }
}
```

### 8.4 GET `/profile/{id}` — Get Profile

Retrieves a single profile with a fully regenerated plan. Includes ownership check.

**Success Response (200):**

```json
{
    "status": "success",
    "data": {
        "sys_id": "abc123...",
        "profile": {
            "age": 30,
            "gender": "male",
            "goal": "fat_loss",
            "meal_preference": "both",
            "plan_version": "1.0.0",
            "created_on": "2026-11-15 10:30:00"
        },
        "schemaVersion": 1,
        "metrics": { ... },
        "mealPlan": [ ... ],
        "workoutPlan": [ ... ]
    }
}
```

### Error Responses

| Status | Code | Description |
|---|---|---|
| 400 | `INVALID_JSON` | Request body is not valid JSON |
| 400 | `VALIDATION_ERROR` | Input validation failed (includes `fields` map) |
| 400 | `MISSING_PARAM` | Required path parameter missing |
| 401 | *(platform)* | Not authenticated |
| 403 | `FORBIDDEN` | User does not own the requested profile |
| 404 | `NOT_FOUND` | Profile not found |
| 500 | `INSERT_FAILED` | GlideRecord insert failed |
| 500 | `INTERNAL_ERROR` | Unhandled server error |

---

## 9. System Properties

All properties are type `string`, readable and writable by **admin only**.

| Property Name | Default | Purpose |
|---|---|---|
| `x_1137390_make_me.activity_factor` | `1.55` | Activity multiplier for maintenance calories (1.55 = moderate activity) |
| `x_1137390_make_me.delta_fat_loss` | `-350` | Calorie delta for fat loss goal (negative = deficit) |
| `x_1137390_make_me.delta_muscle_build` | `300` | Calorie surplus for muscle building |
| `x_1137390_make_me.delta_gain` | `400` | Calorie surplus for weight gain |
| `x_1137390_make_me.min_calories_male` | `1500` | Minimum calorie floor for males |
| `x_1137390_make_me.min_calories_female` | `1200` | Minimum calorie floor for females |

**How to change:** Navigate to **System Properties** → filter by `x_1137390_make_me` → edit the value. Changes take effect immediately on the next calculation.

---

## 10. Client Architecture

### Technology Stack

| Layer | Technology |
|---|---|
| Framework | React 18.2.0 |
| Rendering | `createRoot` (React 18 concurrent) |
| Bundling | Now SDK Vite pipeline |
| Styling | Custom CSS (no CSS-in-JS) |
| State | React `useState` / `useEffect` hooks (no external state library) |
| Routing | Query-parameter-based (`?view=form&id=...`) via `window.history.pushState` |
| API Layer | Fetch API with typed wrappers |

### Entry Points

```mermaid
flowchart TD
    HTML["index.html<br/>(sdk:now-ux-globals)"] --> MAIN["main.tsx<br/>createRoot → App"]
    MAIN --> APP["app.tsx<br/>Router + Layout"]
    APP --> FORM["FormView"]
    APP --> RESULTS["ResultsView"]
    APP --> HISTORY["HistoryView"]
```

### Routing

The app uses query parameters for navigation (no hash routing):

| View | URL | Description |
|---|---|---|
| Form | `?view=form` | New plan creation form |
| Results | `?view=results&id={sys_id}` | Shows computed plan |
| History | `?view=history` | Lists past plans |

Navigation is handled by `navigate(view, params?)` which calls `window.history.pushState` and dispatches a `popstate` event. The `App` component listens for `popstate` to update the route.

### API Service (`services/api.ts`)

A thin wrapper around the Fetch API:

- **Base URL:** `/api/x_1137390_make_me/v1/make_me_fit`
- **Timeout:** 30 seconds (via `AbortController`)
- **Auth:** Sends `X-UserToken` header from `window.g_ck` (ServiceNow session token)
- **Error mapping:** HTTP status codes → typed `ApiError` objects

| Function | HTTP Call |
|---|---|
| `previewPlan(data)` | `POST /plan` |
| `createProfile(data)` | `POST /profile` |
| `listProfiles()` | `GET /profile` |
| `getProfile(id)` | `GET /profile/{id}` |

### Client-Side Validation (`utils/validation.ts`)

Runs before API submission to provide instant feedback:

| Field | Rule |
|---|---|
| `age` | Required, 13–100 |
| `height` | Required, 100–250 cm |
| `weight` | Required, 30–300 kg |
| `fatPercentage` | Optional, 3–60% |

**Note:** Client validation ranges differ slightly from server (client: age ≥ 13; server: age ≥ 10). Server validation is authoritative.

---

## 11. UI Components

### Component Map

| Component | File | Purpose |
|---|---|---|
| **App** | `app.tsx` | Root component — routing, layout, accessibility announcements |
| **Header** | `Header.tsx` | Brand bar with navigation (New Plan / History) |
| **FormView** | `FormView.tsx` | 7-field form with validation, submission, loading state |
| **FormField** | `FormField.tsx` | Reusable labeled field wrapper with error display |
| **ResultsView** | `ResultsView.tsx` | Metrics summary, tabbed meal/workout display, print button |
| **MetricCard** | `MetricCard.tsx` | Card displaying a single metric (BMR, Maintenance, Target) |
| **MealPlanTable** | `MealPlanTable.tsx` | 7-day meal plan with daily tables and totals |
| **WorkoutTable** | `WorkoutTable.tsx` | 7-day workout plan with rest day styling |
| **HistoryView** | `HistoryView.tsx` | List of past plans with click-to-view |
| **LoadingSkeleton** | `LoadingSkeleton.tsx` | Animated placeholder during API calls |
| **ErrorState** | `ErrorState.tsx` | Contextual error display with retry/navigation actions |
| **Disclaimer** | `Disclaimer.tsx` | Fixed footer with medical disclaimer |

### Accessibility Features

- **ARIA live region** for screen reader announcements (`aria-live="polite"`)
- **Tab panel pattern** for meal/workout tabs (`role="tablist"`, `role="tab"`, `role="tabpanel"`)
- **Form validation** with `aria-invalid` and `aria-describedby` linking to error messages
- **Focus visible** ring (`outline: 2px solid var(--mmf-accent)`)
- **Screen-reader-only** class for announcements (`.mmf__sr-only`)
- **`aria-current="page"`** on active navigation button
- **`aria-label`** on all interactive elements
- **`prefers-reduced-motion`** media query disables animations

---

## 12. Theming

### CSS Variables

All colours and design tokens are defined in `:root` in `theme.css`:

| Variable | Value | Usage |
|---|---|---|
| `--mmf-bg` | `#0f1117` | Page background |
| `--mmf-surface` | `#1a1d27` | Card / header background |
| `--mmf-surface-alt` | `#242836` | Input / alternate surface |
| `--mmf-border` | `#2e3344` | Borders |
| `--mmf-text` | `#e8eaed` | Primary text |
| `--mmf-text-muted` | `#9aa0b2` | Secondary / label text |
| `--mmf-accent` | `#4fc3f7` | Primary accent (links, active states) |
| `--mmf-accent-hover` | `#29b6f6` | Accent hover state |
| `--mmf-success` | `#66bb6a` | Success indicators (rest day) |
| `--mmf-warning` | `#ffa726` | Warning alerts |
| `--mmf-danger` | `#ef5350` | Error states |
| `--mmf-radius` | `10px` | Card border radius |
| `--mmf-radius-sm` | `6px` | Input / button border radius |

### Dark Theme

The app is **dark-first by default** — no light theme toggle is provided. The dark palette is built into the CSS variables above.

### Responsive Breakpoints

| Breakpoint | Target | Changes |
|---|---|---|
| `≤ 768px` | Tablet | Form grid → single column, metric cards → stacked, history items → vertical layout |
| `≤ 480px` | Mobile | Tighter padding, full-width buttons, smaller tab text |

### Font

```css
font-family: var(--now-font-family, 'Source Sans Pro', -apple-system, BlinkMacSystemFont, sans-serif);
```

Falls back to the ServiceNow platform font (`--now-font-family`), then system fonts.

---

## 13. PDF Export

### How It Works

The "Download Meal Plan" button in `ResultsView` triggers the browser's native print dialog:

```typescript
const handlePrint = () => {
    document.body.classList.add('mmf-printing');
    window.print();
    document.body.classList.remove('mmf-printing');
};
```

### Print Stylesheet (`print.css`)

- **Hidden elements:** Header, disclaimer, tabs, action buttons, workout plan (meal-only export)
- **Shown elements:** `.mmf-print-only` div containing the meal plan
- **Colour overrides:** White background, black text, light grey borders
- **Page settings:** A4, 2cm margins
- **Page-break:** `break-inside: avoid` on meal days and table rows

### Limitations

- Uses `window.print()` — no server-side PDF generation.
- Output depends on browser's print-to-PDF implementation.
- Workout plan is excluded from print output (meal plan only).
- Users must use "Save as PDF" in the print dialog.

---

## 14. Assumptions & Deviations

| # | Item | Detail |
|---|---|---|
| 1 | **ATF tests** | Not available in Fluent SDK 4.14.2 — must be created via platform UI (System Diagnostics → Automated Test Framework). |
| 2 | **PDF export** | Uses `window.print()` instead of a PDF library. No compatible npm PDF library was confirmed for the ServiceNow UI Page bundler. |
| 3 | **`meal_preference` choice key** | Uses `'non_veg'` (underscore) instead of `'non-veg'` (hyphen). Hyphens in choice keys can cause issues in some ServiceNow contexts. |
| 4 | **No Data Policy Fluent API** | Data policies are not available in the Fluent DSL. If needed, they must be created manually on the instance. |
| 5 | **GlideRecord vs GlideRecordSecure** | `GlideRecord` is used instead of `GlideRecordSecure`. `GlideRecordSecure` may not be typed in `@servicenow/glide`. The REST API handler enforces ownership checks manually. |
| 6 | **Client vs server validation ranges** | Client-side age minimum is 13; server-side is 10. The server is authoritative. |
| 7 | **UI Page (experimental)** | React-based UI Pages via the Fluent SDK are an experimental feature. Behaviour may vary across instance versions. |
| 8 | **Meal plan determinism** | The meal plan generator uses index-based selection (not random), producing the same plan for the same inputs on each regeneration. |
| 9 | **No pagination** | Profile list is capped at 25 records. No offset/cursor pagination is implemented. |
| 10 | **No update/delete endpoints** | The REST API only supports create and read operations. No PATCH or DELETE endpoints exist. |

---

## 15. Testing

### Creating ATF Tests (Platform UI)

Since ATF tests cannot be defined in Fluent SDK 4.14.2, create them manually:

1. Navigate to **System Diagnostics → Automated Test Framework → Tests**.
2. Create a new test in the `x_1137390_make_me` scope.
3. Add test steps as needed.

### Recommended Test Cases

#### Server-Side (ATF Server Script Steps)

| # | Test | Expected |
|---|---|---|
| 1 | Create profile via REST POST with valid data | 201 response, `sys_id` returned, `bmr` > 0 |
| 2 | Create profile with age = 5 (below minimum) | 400 VALIDATION_ERROR, `errors.age` present |
| 3 | Create profile with missing required field (`gender`) | 400 VALIDATION_ERROR |
| 4 | List profiles for current user | 200, `profiles` array returned |
| 5 | Get profile by sys_id (own record) | 200, full plan data with `mealPlan` and `workoutPlan` |
| 6 | Get profile owned by another user (no admin role) | 403 FORBIDDEN |
| 7 | BMR test vector: male, 30y, 180cm, 80kg → 1780 | Field `bmr` on created record = 1780 |
| 8 | BMR test vector: female, 25y, 165cm, 60kg → 1345 | Field `bmr` on created record = 1345 |
| 9 | Calorie floor: very low weight female → target ≥ 1200 | `target_calories ≥ 1200` |

#### Client-Side (Manual Verification Checklist)

- [ ] Form loads with all 7 fields
- [ ] Required fields show validation errors when empty
- [ ] Age/height/weight reject out-of-range values
- [ ] Gender, Meal Preference, and Goal dropdowns show correct options
- [ ] Submit button shows spinner during API call
- [ ] Results view displays 3 metric cards (BMR, Maintenance, Target)
- [ ] Meal plan tab shows 7 days with tables
- [ ] Workout plan tab shows 7 days
- [ ] Day 7 shows rest day styling
- [ ] History view lists past plans
- [ ] Clicking a history item navigates to results
- [ ] Print/PDF exports meal plan only
- [ ] App works at 768px and 480px widths
- [ ] Focus is visible on all interactive elements
- [ ] Screen reader announces form errors and view changes

---

## 16. Known Limitations

| # | Limitation | Impact |
|---|---|---|
| 1 | **React UI Page experimental** | The React UI Page feature in Fluent SDK is experimental. Future SDK versions may change behaviour or APIs. |
| 2 | **Print PDF fallback** | PDF generation relies on the browser's print-to-PDF. Quality, layout, and availability vary by browser and OS. |
| 3 | **No offline support** | The app requires an active ServiceNow session. No service worker or offline caching. |
| 4 | **No i18n** | All text is hard-coded in English. No translation framework is used. |
| 5 | **Meal catalog is static** | Meals are defined in code. Adding new meals requires a code change and redeployment. |
| 6 | **No image support** | Meal and exercise items are text-only. No photos or illustrations. |
| 7 | **Single activity factor** | All users share the same activity factor (system property). There is no per-user activity level selection. |
| 8 | **25-record history cap** | Only the most recent 25 profiles are returned. No infinite scroll or pagination. |
| 9 | **No real-time updates** | History does not auto-refresh. Users must navigate away and back to see new entries. |
| 10 | **Script Include `require()`** | `generateMealPlan` and `generateWorkoutPlan` in the Script Include depend on compiled modules being available at runtime via `require()`. |

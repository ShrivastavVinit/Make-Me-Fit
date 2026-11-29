// Script Include: FitnessMealPlan
// Generates a 7-day meal plan based on calorie targets and diet preferences.
// Uses FitnessMealCatalog internally.
// NOTE: Script Include files must NOT import Glide APIs — they are auto-available at runtime.

/* global Class */
/* eslint-disable no-undef */

var FitnessMealPlan = Class.create();
FitnessMealPlan.prototype = {
    initialize: function () {
        // Stateless utility
    },

    /**
     * Filters catalog meals by diet preference.
     * 'both' = all meals; 'veg' = veg only; 'non_veg' = non_veg only.
     * @param {Array} meals
     * @param {string} pref - 'veg', 'non_veg', or 'both'
     * @returns {Array}
     */
    _filterByPreference: function (meals, pref) {
        if (pref === 'both') {
            return meals;
        }
        var result = [];
        for (var i = 0; i < meals.length; i++) {
            var m = meals[i];
            if (m.tags.indexOf(pref) !== -1) {
                result.push(m);
            }
        }
        return result;
    },

    /**
     * Deterministic pick: uses day index as seed offset into the list of candidates.
     * @param {Array} candidates
     * @param {number} dayIndex
     * @param {number} slotIndex
     * @returns {object}
     */
    _pickMeal: function (candidates, dayIndex, slotIndex) {
        var idx = (dayIndex * 7 + slotIndex * 3) % candidates.length;
        return candidates[idx];
    },

    /**
     * Scales a meal's macros proportionally to match a calorie budget.
     * @param {object} meal
     * @param {number} targetCalories
     * @returns {object}
     */
    _scaleMeal: function (meal, targetCalories) {
        var ratio = targetCalories / meal.calories;
        return {
            name: meal.name,
            calories: Math.round(meal.calories * ratio),
            protein: Math.round(meal.protein * ratio),
            carbs: Math.round(meal.carbs * ratio),
            fat: Math.round(meal.fat * ratio)
        };
    },

    /**
     * Generates a 7-day meal plan.
     *
     * @param {number} targetCalories - Daily calorie target
     * @param {string} mealPreference - 'veg', 'non_veg', or 'both'
     * @param {string} goal - 'fat_loss', 'muscle_build', or 'gain'
     * @returns {{ days: Array }} Each day: { day, meals[], totals: { calories, protein, carbs, fat } }
     */
    generate: function (targetCalories, mealPreference, goal) {
        var catalog = new FitnessMealCatalog();
        var allMeals = catalog.getCatalog();
        var filtered = this._filterByPreference(allMeals, mealPreference);

        var includeWorkout = (goal === 'muscle_build');
        var coreSlots = ['breakfast', 'lunch', 'snack', 'dinner'];
        var workoutSlots = ['pre_workout', 'post_workout'];
        var slotsForDay = includeWorkout
            ? coreSlots.concat(workoutSlots)
            : coreSlots;

        // Calorie budget weights per slot
        var slotWeights = {
            breakfast: 25,
            lunch: 30,
            snack: includeWorkout ? 10 : 15,
            dinner: 30,
            pre_workout: 2.5,
            post_workout: 2.5
        };

        var totalWeight = 0;
        for (var sw = 0; sw < slotsForDay.length; sw++) {
            totalWeight += slotWeights[slotsForDay[sw]];
        }

        var days = [];

        for (var d = 0; d < 7; d++) {
            var meals = [];
            var runningCal = 0;

            for (var s = 0; s < slotsForDay.length; s++) {
                var slotType = slotsForDay[s];
                var candidates = [];
                for (var c = 0; c < filtered.length; c++) {
                    if (filtered[c].type === slotType) {
                        candidates.push(filtered[c]);
                    }
                }

                var picked;
                var budgetCal;

                if (candidates.length === 0) {
                    // Fallback: pick any matching meal regardless of type
                    var fallback = filtered.length > 0 ? filtered[(d + s) % filtered.length] : allMeals[0];
                    budgetCal = Math.round((slotWeights[slotType] / totalWeight) * targetCalories);
                    var scaledFallback = this._scaleMeal(fallback, budgetCal);
                    scaledFallback.name = fallback.name;
                    meals.push(scaledFallback);
                    runningCal += budgetCal;
                    continue;
                }

                picked = this._pickMeal(candidates, d, s);

                // Last slot gets the remainder to keep total within ±5%
                if (s === slotsForDay.length - 1) {
                    var remainder = targetCalories - runningCal;
                    var minRemainder = Math.max(remainder, 100);
                    meals.push(this._scaleMeal(picked, minRemainder));
                    runningCal += minRemainder;
                } else {
                    budgetCal = Math.round((slotWeights[slotType] / totalWeight) * targetCalories);
                    meals.push(this._scaleMeal(picked, budgetCal));
                    runningCal += budgetCal;
                }
            }

            var totals = { calories: 0, protein: 0, carbs: 0, fat: 0 };
            for (var m = 0; m < meals.length; m++) {
                totals.calories += meals[m].calories;
                totals.protein += meals[m].protein;
                totals.carbs += meals[m].carbs;
                totals.fat += meals[m].fat;
            }

            days.push({
                day: d + 1,
                meals: meals,
                totals: totals
            });
        }

        return { days: days };
    },

    type: 'FitnessMealPlan'
};

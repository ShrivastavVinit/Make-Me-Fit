// Script Include: FitnessMealCatalog
// Provides the meal catalog used by FitnessMealPlan.
// NOTE: Script Include files must NOT import Glide APIs — they are auto-available at runtime.

/* global Class */
/* eslint-disable no-undef */

var FitnessMealCatalog = Class.create();
FitnessMealCatalog.prototype = {
    initialize: function () {
        // Stateless utility
    },

    /**
     * Returns the full meal catalog array.
     * Each entry: { name, type, calories, protein, carbs, fat, tags[] }
     *   type: breakfast | lunch | snack | dinner | pre_workout | post_workout
     *   tags: ['veg'] or ['non_veg']
     *
     * @returns {Array} Array of meal objects
     */
    getCatalog: function () {
        return [
            // ────────────── BREAKFAST ──────────────
            { name: 'Oatmeal with Banana', type: 'breakfast', calories: 350, protein: 12, carbs: 55, fat: 8, tags: ['veg'] },
            { name: 'Greek Yogurt Parfait', type: 'breakfast', calories: 320, protein: 20, carbs: 40, fat: 8, tags: ['veg'] },
            { name: 'Scrambled Eggs on Toast', type: 'breakfast', calories: 400, protein: 24, carbs: 30, fat: 18, tags: ['non_veg'] },
            { name: 'Peanut Butter Toast', type: 'breakfast', calories: 380, protein: 14, carbs: 42, fat: 16, tags: ['veg'] },
            { name: 'Egg White Omelette with Vegetables', type: 'breakfast', calories: 280, protein: 28, carbs: 12, fat: 10, tags: ['non_veg'] },
            { name: 'Smoothie Bowl with Mixed Berries', type: 'breakfast', calories: 340, protein: 10, carbs: 58, fat: 6, tags: ['veg'] },
            { name: 'Whole Wheat Pancakes with Honey', type: 'breakfast', calories: 420, protein: 12, carbs: 68, fat: 10, tags: ['veg'] },

            // ────────────── LUNCH ──────────────
            { name: 'Grilled Chicken Breast with Rice', type: 'lunch', calories: 520, protein: 42, carbs: 55, fat: 10, tags: ['non_veg'] },
            { name: 'Lentil Soup with Whole Wheat Bread', type: 'lunch', calories: 450, protein: 22, carbs: 60, fat: 10, tags: ['veg'] },
            { name: 'Tuna Salad Wrap', type: 'lunch', calories: 480, protein: 35, carbs: 40, fat: 16, tags: ['non_veg'] },
            { name: 'Chickpea Curry with Brown Rice', type: 'lunch', calories: 500, protein: 18, carbs: 72, fat: 12, tags: ['veg'] },
            { name: 'Turkey and Avocado Sandwich', type: 'lunch', calories: 490, protein: 30, carbs: 42, fat: 18, tags: ['non_veg'] },
            { name: 'Quinoa and Black Bean Bowl', type: 'lunch', calories: 470, protein: 20, carbs: 65, fat: 10, tags: ['veg'] },
            { name: 'Grilled Salmon with Sweet Potato', type: 'lunch', calories: 550, protein: 38, carbs: 48, fat: 16, tags: ['non_veg'] },
            { name: 'Vegetable Stir-fry with Tofu', type: 'lunch', calories: 420, protein: 22, carbs: 48, fat: 14, tags: ['veg'] },

            // ────────────── SNACK ──────────────
            { name: 'Mixed Nuts and Dried Fruit', type: 'snack', calories: 200, protein: 6, carbs: 18, fat: 12, tags: ['veg'] },
            { name: 'Protein Bar', type: 'snack', calories: 220, protein: 20, carbs: 24, fat: 6, tags: ['veg'] },
            { name: 'Apple with Almond Butter', type: 'snack', calories: 230, protein: 6, carbs: 30, fat: 10, tags: ['veg'] },
            { name: 'Cottage Cheese with Pineapple', type: 'snack', calories: 180, protein: 16, carbs: 20, fat: 4, tags: ['veg'] },
            { name: 'Hummus with Carrot Sticks', type: 'snack', calories: 170, protein: 6, carbs: 22, fat: 8, tags: ['veg'] },
            { name: 'Hard Boiled Eggs', type: 'snack', calories: 160, protein: 14, carbs: 2, fat: 10, tags: ['non_veg'] },
            { name: 'Trail Mix', type: 'snack', calories: 250, protein: 8, carbs: 28, fat: 14, tags: ['veg'] },
            { name: 'Rice Cakes with Avocado', type: 'snack', calories: 190, protein: 4, carbs: 26, fat: 8, tags: ['veg'] },

            // ────────────── DINNER ──────────────
            { name: 'Baked Chicken with Roasted Vegetables', type: 'dinner', calories: 480, protein: 38, carbs: 35, fat: 14, tags: ['non_veg'] },
            { name: 'Pasta with Marinara Sauce', type: 'dinner', calories: 520, protein: 16, carbs: 80, fat: 12, tags: ['veg'] },
            { name: 'Beef Stir-fry with Noodles', type: 'dinner', calories: 560, protein: 35, carbs: 55, fat: 18, tags: ['non_veg'] },
            { name: 'Vegetable Curry with Basmati Rice', type: 'dinner', calories: 480, protein: 14, carbs: 70, fat: 12, tags: ['veg'] },
            { name: 'Grilled Fish with Couscous', type: 'dinner', calories: 460, protein: 36, carbs: 45, fat: 10, tags: ['non_veg'] },
            { name: 'Bean and Vegetable Stew', type: 'dinner', calories: 440, protein: 20, carbs: 58, fat: 10, tags: ['veg'] },
            { name: 'Pan-seared Chicken with Quinoa', type: 'dinner', calories: 510, protein: 40, carbs: 48, fat: 12, tags: ['non_veg'] },
            { name: 'Stuffed Bell Peppers with Rice', type: 'dinner', calories: 430, protein: 18, carbs: 56, fat: 12, tags: ['veg'] },

            // ────────────── PRE-WORKOUT ──────────────
            { name: 'Banana with Peanut Butter', type: 'pre_workout', calories: 280, protein: 8, carbs: 38, fat: 12, tags: ['veg'] },
            { name: 'Whole Wheat Toast with Honey', type: 'pre_workout', calories: 220, protein: 6, carbs: 40, fat: 4, tags: ['veg'] },
            { name: 'Chicken Breast Bites', type: 'pre_workout', calories: 250, protein: 30, carbs: 8, fat: 10, tags: ['non_veg'] },
            { name: 'Energy Balls', type: 'pre_workout', calories: 200, protein: 8, carbs: 28, fat: 8, tags: ['veg'] },

            // ────────────── POST-WORKOUT ──────────────
            { name: 'Protein Shake with Banana', type: 'post_workout', calories: 300, protein: 30, carbs: 35, fat: 4, tags: ['veg'] },
            { name: 'Chicken and Rice Bowl', type: 'post_workout', calories: 450, protein: 38, carbs: 50, fat: 8, tags: ['non_veg'] },
            { name: 'Chocolate Milk and Oat Bar', type: 'post_workout', calories: 350, protein: 18, carbs: 50, fat: 8, tags: ['veg'] },
            { name: 'Tuna on Whole Wheat Crackers', type: 'post_workout', calories: 320, protein: 28, carbs: 30, fat: 8, tags: ['non_veg'] },
            { name: 'Egg and Veggie Wrap', type: 'post_workout', calories: 380, protein: 24, carbs: 38, fat: 12, tags: ['non_veg'] }
        ];
    },

    type: 'FitnessMealCatalog'
};

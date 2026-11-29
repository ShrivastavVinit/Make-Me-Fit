// Script Include: FitnessCalculator
// BMR and calorie calculations using Mifflin-St Jeor equation.
// NOTE: Script Include files must NOT import Glide APIs — gs is auto-available at runtime.

/* global Class, gs */
/* eslint-disable no-undef */

var FitnessCalculator = Class.create();
FitnessCalculator.prototype = {
    initialize: function () {
        // Stateless utility
    },

    /**
     * Calculates BMR using the Mifflin-St Jeor formula.
     *
     * Male:   10 * weight + 6.25 * height - 5 * age + 5
     * Female: 10 * weight + 6.25 * height - 5 * age - 161
     *
     * @param {string} gender - 'male' or 'female'
     * @param {number} weight - Body weight in kilograms
     * @param {number} height - Height in centimetres
     * @param {number} age    - Age in years
     * @returns {number} Rounded BMR in kcal/day
     */
    calculateBmr: function (gender, weight, height, age) {
        var base = 10 * weight + 6.25 * height - 5 * age;
        var modifier = gender === 'male' ? 5 : -161;
        return Math.round(base + modifier);
    },

    /**
     * Calculates BMR, maintenance calories, and goal-adjusted target calories.
     * Reads system properties for activity factor, deltas, and calorie floors.
     * Applies floor clamping with CALORIE_FLOOR_APPLIED warning.
     *
     * @param {object} data - { gender, weight, height, age, goal }
     * @returns {{ bmr: number, maintenanceCalories: number, targetCalories: number, warnings: string[] }}
     */
    calculateAll: function (data) {
        var gender = data.gender || 'male';
        var weight = parseInt(data.weight, 10) || 0;
        var height = parseInt(data.height, 10) || 0;
        var age = parseInt(data.age, 10) || 0;
        var goal = data.goal || 'fat_loss';

        var bmr = this.calculateBmr(gender, weight, height, age);

        var activityFactor = parseFloat(gs.getProperty('x_1137390_make_me.activity_factor')) || 1.55;
        var maintenanceCalories = Math.round(bmr * activityFactor);

        var deltaMap = {
            fat_loss: 'x_1137390_make_me.delta_fat_loss',
            muscle_build: 'x_1137390_make_me.delta_muscle_build',
            gain: 'x_1137390_make_me.delta_gain'
        };
        var delta = parseInt(gs.getProperty(deltaMap[goal] || deltaMap.fat_loss), 10) || 0;

        var minCalories = gender === 'male'
            ? (parseInt(gs.getProperty('x_1137390_make_me.min_calories_male'), 10) || 1500)
            : (parseInt(gs.getProperty('x_1137390_make_me.min_calories_female'), 10) || 1200);

        var warnings = [];
        var targetCalories = maintenanceCalories + delta;
        if (targetCalories < minCalories) {
            targetCalories = minCalories;
            warnings.push('CALORIE_FLOOR_APPLIED');
        }

        return {
            bmr: bmr,
            maintenanceCalories: maintenanceCalories,
            targetCalories: Math.round(targetCalories),
            warnings: warnings
        };
    },

    type: 'FitnessCalculator'
};

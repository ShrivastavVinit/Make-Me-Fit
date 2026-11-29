// Script Include: FitnessEngine
// Public-facing facade that delegates to the internal ScriptIncludes.
// NOTE: Script Include files must NOT import Glide APIs — they are auto-available at runtime.

/* global Class, gs */
/* eslint-disable no-undef */

var FitnessEngine = Class.create();
FitnessEngine.prototype = {
    initialize: function () {
        // No-op — stateless utility class
    },

    /**
     * Calculates BMR, maintenance, and target calories for a profile object.
     * Delegates to FitnessCalculator.
     * @param {object} profile - { gender, weight, height, age, goal }
     * @returns {object} { bmr, maintenanceCalories, targetCalories, warnings }
     */
    calculate: function (profile) {
        var calculator = new x_1137390_make_me.FitnessCalculator();
        return calculator.calculateAll(profile);
    },

    /**
     * Validates fitness profile input data.
     * Delegates to FitnessValidator.
     * @param {object} data - The profile input object
     * @returns {{ valid: boolean, errors: object }}
     */
    validate: function (data) {
        var validator = new x_1137390_make_me.FitnessValidator();
        return validator.validate(data);
    },

    /**
     * Generates a 7-day meal plan.
     * Delegates to FitnessMealPlan.
     * @param {object} params - { targetCalories, mealPreference, goal }
     * @returns {{ days: Array }}
     */
    generateMealPlan: function (params) {
        var mealPlan = new x_1137390_make_me.FitnessMealPlan();
        return mealPlan.generate(params.targetCalories, params.mealPreference, params.goal);
    },

    /**
     * Generates a 7-day workout plan.
     * Delegates to FitnessWorkoutPlan.
     * @param {string} goal - 'fat_loss' | 'muscle_build' | 'gain'
     * @returns {{ days: Array }}
     */
    generateWorkoutPlan: function (goal) {
        var workoutPlan = new x_1137390_make_me.FitnessWorkoutPlan();
        return workoutPlan.generate(goal);
    },

    type: 'FitnessEngine'
};

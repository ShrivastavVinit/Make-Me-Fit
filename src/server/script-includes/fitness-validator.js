// Script Include: FitnessValidator
// Validates fitness profile input data.
// NOTE: Script Include files must NOT import Glide APIs — they are auto-available at runtime.

/* global Class */
/* eslint-disable no-undef */

var FitnessValidator = Class.create();
FitnessValidator.prototype = {
    initialize: function () {
        this.VALID_GENDERS = ['male', 'female'];
        this.VALID_MEAL_PREFS = ['veg', 'non_veg', 'both'];
        this.VALID_GOALS = ['fat_loss', 'muscle_build', 'gain'];
    },

    /**
     * Strips HTML tags and control characters from a string.
     * Preserves normal printable text and standard whitespace.
     * @param {string} input
     * @returns {string}
     */
    _sanitize: function (input) {
        if (typeof input !== 'string') {
            return '';
        }
        var cleaned = input.replace(/<[^>]*>/g, '');
        cleaned = cleaned.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F]/g, '');
        return cleaned.trim();
    },

    /**
     * Safely parses a value to an integer.
     * @param {*} val
     * @param {number} fallback
     * @returns {number}
     */
    _safeInt: function (val, fallback) {
        if (val === null || val === undefined || val === '') {
            return fallback;
        }
        var parsed = parseInt(String(val), 10);
        return isFinite(parsed) ? parsed : fallback;
    },

    /**
     * Safely parses a value to a float.
     * @param {*} val
     * @param {number} fallback
     * @returns {number}
     */
    _safeFloat: function (val, fallback) {
        if (val === null || val === undefined || val === '') {
            return fallback;
        }
        var parsed = parseFloat(String(val));
        return isFinite(parsed) ? parsed : fallback;
    },

    /**
     * Validates a fitness profile payload.
     * Returns field-level errors keyed by field name.
     * Strings are sanitised (HTML / control chars stripped) before checks.
     *
     * @param {object} data - The profile input object
     * @returns {{ valid: boolean, errors: object }} Result with field-level error messages
     */
    validate: function (data) {
        var errors = {};

        if (data === null || data === undefined || typeof data !== 'object') {
            return { valid: false, errors: { _general: 'Request body must be a JSON object' } };
        }

        // --- age ---
        var age = this._safeInt(data.age, -1);
        if (age < 10 || age > 100 || age !== Math.floor(age)) {
            errors.age = 'Age must be an integer between 10 and 100';
        }

        // --- gender ---
        var gender = this._sanitize(String(data.gender || ''));
        if (this.VALID_GENDERS.indexOf(gender) === -1) {
            errors.gender = "Gender must be 'male' or 'female'";
        }

        // --- height ---
        var height = this._safeInt(data.height, -1);
        if (height < 100 || height > 250 || height !== Math.floor(height)) {
            errors.height = 'Height must be an integer between 100 and 250 cm';
        }

        // --- weight ---
        var weight = this._safeInt(data.weight, -1);
        if (weight < 30 || weight > 300 || weight !== Math.floor(weight)) {
            errors.weight = 'Weight must be an integer between 30 and 300 kg';
        }

        // --- fat_percentage (optional) ---
        if (data.fat_percentage !== undefined && data.fat_percentage !== null && data.fat_percentage !== '') {
            var fat = this._safeFloat(data.fat_percentage, -1);
            if (fat < 3 || fat > 60) {
                errors.fat_percentage = 'Body fat percentage must be between 3 and 60';
            }
        }

        // --- meal_preference ---
        var mealPref = this._sanitize(String(data.meal_preference || ''));
        if (this.VALID_MEAL_PREFS.indexOf(mealPref) === -1) {
            errors.meal_preference = "Meal preference must be 'veg', 'non_veg', or 'both'";
        }

        // --- goal ---
        var goal = this._sanitize(String(data.goal || ''));
        if (this.VALID_GOALS.indexOf(goal) === -1) {
            errors.goal = "Goal must be 'fat_loss', 'muscle_build', or 'gain'";
        }

        var hasErrors = false;
        for (var key in errors) {
            if (errors.hasOwnProperty(key)) {
                hasErrors = true;
                break;
            }
        }

        return {
            valid: !hasErrors,
            errors: errors
        };
    },

    type: 'FitnessValidator'
};

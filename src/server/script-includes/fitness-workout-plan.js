// Script Include: FitnessWorkoutPlan
// Generates a 7-day workout plan (6 training + 1 rest) tailored to the user's goal.
// NOTE: Script Include files must NOT import Glide APIs — they are auto-available at runtime.

/* global Class */
/* eslint-disable no-undef */

var FitnessWorkoutPlan = Class.create();
FitnessWorkoutPlan.prototype = {
    initialize: function () {
        // Stateless utility
    },

    // ─────────────────────── Exercise templates ───────────────────────

    _pushExercises: function () {
        return [
            { name: 'Barbell Bench Press', sets: 4, reps: '8-10', restSec: 90, notes: 'Warmup: 5 min arm circles and band pull-aparts' },
            { name: 'Overhead Press', sets: 4, reps: '8-10', restSec: 90 },
            { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12', restSec: 60 },
            { name: 'Lateral Raises', sets: 3, reps: '12-15', restSec: 60 },
            { name: 'Tricep Pushdowns', sets: 3, reps: '12-15', restSec: 60 },
            { name: 'Overhead Tricep Extension', sets: 3, reps: '12-15', restSec: 60, notes: 'Cooldown: 5 min light stretching' }
        ];
    },

    _pullExercises: function () {
        return [
            { name: 'Barbell Deadlift', sets: 4, reps: '6-8', restSec: 120, notes: 'Warmup: 5 min rowing machine' },
            { name: 'Pull-ups', sets: 4, reps: '6-10', restSec: 90 },
            { name: 'Barbell Rows', sets: 4, reps: '8-10', restSec: 90 },
            { name: 'Face Pulls', sets: 3, reps: '12-15', restSec: 60 },
            { name: 'Dumbbell Bicep Curls', sets: 3, reps: '10-12', restSec: 60 },
            { name: 'Hammer Curls', sets: 3, reps: '12-15', restSec: 60, notes: 'Cooldown: 5 min light stretching' }
        ];
    },

    _legsExercises: function () {
        return [
            { name: 'Barbell Back Squat', sets: 4, reps: '8-10', restSec: 120, notes: 'Warmup: 5 min dynamic leg stretches' },
            { name: 'Romanian Deadlift', sets: 4, reps: '8-10', restSec: 90 },
            { name: 'Leg Press', sets: 3, reps: '10-12', restSec: 90 },
            { name: 'Walking Lunges', sets: 3, reps: '12 each leg', restSec: 60 },
            { name: 'Leg Curls', sets: 3, reps: '12-15', restSec: 60 },
            { name: 'Calf Raises', sets: 4, reps: '15-20', restSec: 45, notes: 'Cooldown: 5 min foam rolling' }
        ];
    },

    _upperExercises: function () {
        return [
            { name: 'Barbell Bench Press', sets: 4, reps: '8-10', restSec: 90, notes: 'Warmup: 5 min arm circles and band pull-aparts' },
            { name: 'Barbell Rows', sets: 4, reps: '8-10', restSec: 90 },
            { name: 'Overhead Press', sets: 3, reps: '10-12', restSec: 60 },
            { name: 'Lat Pulldown', sets: 3, reps: '10-12', restSec: 60 },
            { name: 'Dumbbell Flyes', sets: 3, reps: '12-15', restSec: 60 },
            { name: 'Bicep Curls', sets: 3, reps: '12-15', restSec: 60, notes: 'Cooldown: 5 min upper body stretching' }
        ];
    },

    _lowerExercises: function () {
        return [
            { name: 'Barbell Back Squat', sets: 4, reps: '8-10', restSec: 120, notes: 'Warmup: 5 min light cycling' },
            { name: 'Romanian Deadlift', sets: 4, reps: '8-10', restSec: 90 },
            { name: 'Bulgarian Split Squats', sets: 3, reps: '10 each leg', restSec: 60 },
            { name: 'Leg Curls', sets: 3, reps: '12-15', restSec: 60 },
            { name: 'Hip Thrusts', sets: 3, reps: '10-12', restSec: 60 },
            { name: 'Calf Raises', sets: 4, reps: '15-20', restSec: 45, notes: 'Cooldown: 5 min foam rolling' }
        ];
    },

    _conditioningFinisher: function () {
        return {
            name: 'HIIT Cardio Finisher',
            sets: 1,
            reps: '10 min intervals',
            restSec: 0,
            notes: '30 sec sprint / 30 sec rest x 10'
        };
    },

    // ───────────── Heavy compound variants for "gain" ─────────────

    _pushHeavy: function () {
        return [
            { name: 'Barbell Bench Press', sets: 5, reps: '5-6', restSec: 120, notes: 'Warmup: progressive bar-only sets' },
            { name: 'Overhead Press', sets: 5, reps: '5-6', restSec: 120 },
            { name: 'Weighted Dips', sets: 4, reps: '6-8', restSec: 90 },
            { name: 'Incline Dumbbell Press', sets: 3, reps: '8-10', restSec: 90 },
            { name: 'Lateral Raises', sets: 3, reps: '12-15', restSec: 60 },
            { name: 'Tricep Pushdowns', sets: 3, reps: '10-12', restSec: 60, notes: 'Cooldown: 5 min light stretching' }
        ];
    },

    _pullHeavy: function () {
        return [
            { name: 'Barbell Deadlift', sets: 5, reps: '3-5', restSec: 180, notes: 'Warmup: 5 min rowing machine + progressive sets' },
            { name: 'Weighted Pull-ups', sets: 4, reps: '5-8', restSec: 120 },
            { name: 'Barbell Rows', sets: 4, reps: '6-8', restSec: 90 },
            { name: 'T-Bar Rows', sets: 3, reps: '8-10', restSec: 90 },
            { name: 'Barbell Bicep Curls', sets: 3, reps: '8-10', restSec: 60 },
            { name: 'Face Pulls', sets: 3, reps: '15-20', restSec: 60, notes: 'Cooldown: 5 min light stretching' }
        ];
    },

    _legsHeavy: function () {
        return [
            { name: 'Barbell Back Squat', sets: 5, reps: '5-6', restSec: 180, notes: 'Warmup: goblet squats + leg swings' },
            { name: 'Barbell Front Squat', sets: 4, reps: '6-8', restSec: 120 },
            { name: 'Romanian Deadlift', sets: 4, reps: '6-8', restSec: 90 },
            { name: 'Leg Press', sets: 3, reps: '8-10', restSec: 90 },
            { name: 'Walking Lunges', sets: 3, reps: '10 each leg', restSec: 60 },
            { name: 'Calf Raises', sets: 4, reps: '12-15', restSec: 60, notes: 'Cooldown: 5 min foam rolling' }
        ];
    },

    _restDay: function () {
        return {
            day: 7,
            focus: 'Rest & Recovery',
            exercises: [
                {
                    name: 'Light Walking or Yoga',
                    sets: 1,
                    reps: '20-30 min',
                    restSec: 0,
                    notes: 'Active recovery — keep intensity low. Focus on mobility and stretching.'
                }
            ]
        };
    },

    // ─────────────────────── Plan builders ───────────────────────

    _buildFatLossPlan: function () {
        var upper = this._upperExercises();
        upper.push(this._conditioningFinisher());
        var lower = this._lowerExercises();
        lower.push(this._conditioningFinisher());

        return [
            { day: 1, focus: 'Upper Body + Conditioning', exercises: upper },
            { day: 2, focus: 'Lower Body + Conditioning', exercises: lower },
            { day: 3, focus: 'Upper Body + Conditioning', exercises: this._upperExercises().concat([this._conditioningFinisher()]) },
            { day: 4, focus: 'Lower Body + Conditioning', exercises: this._lowerExercises().concat([this._conditioningFinisher()]) },
            { day: 5, focus: 'Upper Body + Conditioning', exercises: this._upperExercises().concat([this._conditioningFinisher()]) },
            { day: 6, focus: 'Lower Body + Conditioning', exercises: this._lowerExercises().concat([this._conditioningFinisher()]) },
            this._restDay()
        ];
    },

    _buildMuscleBuildPlan: function () {
        return [
            { day: 1, focus: 'Push (Chest, Shoulders, Triceps)', exercises: this._pushExercises() },
            { day: 2, focus: 'Pull (Back, Biceps)', exercises: this._pullExercises() },
            { day: 3, focus: 'Legs', exercises: this._legsExercises() },
            { day: 4, focus: 'Push (Chest, Shoulders, Triceps)', exercises: this._pushExercises() },
            { day: 5, focus: 'Pull (Back, Biceps)', exercises: this._pullExercises() },
            { day: 6, focus: 'Legs', exercises: this._legsExercises() },
            this._restDay()
        ];
    },

    _buildGainPlan: function () {
        return [
            { day: 1, focus: 'Push — Heavy Compounds', exercises: this._pushHeavy() },
            { day: 2, focus: 'Pull — Heavy Compounds', exercises: this._pullHeavy() },
            { day: 3, focus: 'Legs — Heavy Compounds', exercises: this._legsHeavy() },
            { day: 4, focus: 'Push — Heavy Compounds', exercises: this._pushHeavy() },
            { day: 5, focus: 'Pull — Heavy Compounds', exercises: this._pullHeavy() },
            { day: 6, focus: 'Legs — Heavy Compounds', exercises: this._legsHeavy() },
            this._restDay()
        ];
    },

    // ─────────────────────── Public API ───────────────────────

    /**
     * Generates a 7-day workout plan based on the user's goal.
     *
     * - fat_loss: Upper / Lower split with HIIT conditioning finisher
     * - muscle_build: Push / Pull / Legs × 2
     * - gain: Push / Pull / Legs × 2 (heavier compound focus)
     *
     * @param {string} goal - 'fat_loss', 'muscle_build', or 'gain'
     * @returns {{ days: Array }} Each day: { day, focus, exercises[] }
     */
    generate: function (goal) {
        var days;
        switch (goal) {
            case 'fat_loss':
                days = this._buildFatLossPlan();
                break;
            case 'muscle_build':
                days = this._buildMuscleBuildPlan();
                break;
            case 'gain':
                days = this._buildGainPlan();
                break;
            default:
                days = this._buildMuscleBuildPlan();
                break;
        }
        return { days: days };
    },

    type: 'FitnessWorkoutPlan'
};

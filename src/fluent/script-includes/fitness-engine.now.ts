import '@servicenow/sdk/global'
import { ScriptInclude } from '@servicenow/sdk/core'

ScriptInclude({
    $id: Now.ID['FitnessValidator'],
    name: 'FitnessValidator',
    script: Now.include('../../server/script-includes/fitness-validator.js'),
    description: 'Validates fitness profile input data',
    accessibleFrom: 'package_private',
})

ScriptInclude({
    $id: Now.ID['FitnessCalculator'],
    name: 'FitnessCalculator',
    script: Now.include('../../server/script-includes/fitness-calculator.js'),
    description: 'BMR and calorie calculations using Mifflin-St Jeor equation',
    accessibleFrom: 'package_private',
})

ScriptInclude({
    $id: Now.ID['FitnessMealCatalog'],
    name: 'FitnessMealCatalog',
    script: Now.include('../../server/script-includes/fitness-meal-catalog.js'),
    description: 'Meal catalog with macro-nutrient data for plan generation',
    accessibleFrom: 'package_private',
})

ScriptInclude({
    $id: Now.ID['FitnessMealPlan'],
    name: 'FitnessMealPlan',
    script: Now.include('../../server/script-includes/fitness-meal-plan.js'),
    description: 'Generates 7-day meal plans based on calorie targets and diet preferences',
    accessibleFrom: 'package_private',
})

ScriptInclude({
    $id: Now.ID['FitnessWorkoutPlan'],
    name: 'FitnessWorkoutPlan',
    script: Now.include('../../server/script-includes/fitness-workout-plan.js'),
    description: 'Generates 7-day workout plans based on fitness goals',
    accessibleFrom: 'package_private',
})

ScriptInclude({
    $id: Now.ID['FitnessResponseHelper'],
    name: 'FitnessResponseHelper',
    script: Now.include('../../server/script-includes/fitness-response-helper.js'),
    description: 'REST API response envelope helpers for consistent JSON output',
    accessibleFrom: 'package_private',
})

ScriptInclude({
    $id: Now.ID['FitnessPDFGenerator'],
    name: 'FitnessPDFGenerator',
    script: Now.include('../../server/script-includes/fitness-pdf-generator.js'),
    description: 'Generates PDF attachments for diet and workout plan records',
    accessibleFrom: 'package_private',
})

// Keep FitnessEngine as a public-facing facade for external consumers
ScriptInclude({
    $id: Now.ID['FitnessEngine'],
    name: 'FitnessEngine',
    script: Now.include('../../server/script-includes/fitness-engine.js'),
    description: 'Public API facade for fitness calculations and plan generation',
    accessibleFrom: 'public',
})

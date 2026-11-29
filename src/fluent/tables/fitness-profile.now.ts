import '@servicenow/sdk/global'
import {
    Table,
    ReferenceColumn,
    IntegerColumn,
    StringColumn,
    DecimalColumn,
} from '@servicenow/sdk/core'

export const x_1137390_make_me_fit_profile = Table({
    name: 'x_1137390_make_me_fit_profile',
    label: 'Fitness Profile',
    display: 'user',
    allowWebServiceAccess: true,
    schema: {
        user: ReferenceColumn({
            label: 'User',
            referenceTable: 'sys_user',
            mandatory: true,
            default: 'javascript:gs.getUserID()',
        }),
        age: IntegerColumn({
            label: 'Age',
            mandatory: true,
        }),
        gender: StringColumn({
            label: 'Gender',
            mandatory: true,
            choices: {
                male: 'Male',
                female: 'Female',
            },
            dropdown: 'dropdown_without_none',
        }),
        height: IntegerColumn({
            label: 'Height (cm)',
            mandatory: true,
        }),
        weight: IntegerColumn({
            label: 'Weight (kg)',
            mandatory: true,
        }),
        fat_percentage: DecimalColumn({
            label: 'Body Fat %',
        }),
        meal_preference: StringColumn({
            label: 'Meal Preference',
            mandatory: true,
            choices: {
                veg: 'Vegetarian',
                non_veg: 'Non-Vegetarian',
                both: 'Both',
            },
            dropdown: 'dropdown_without_none',
        }),
        goal: StringColumn({
            label: 'Goal',
            mandatory: true,
            choices: {
                fat_loss: 'Fat Loss',
                muscle_build: 'Muscle Build',
                gain: 'Weight Gain',
            },
            dropdown: 'dropdown_without_none',
        }),
        bmr: IntegerColumn({
            label: 'BMR (kcal)',
            readOnly: true,
        }),
        maintenance_calories: IntegerColumn({
            label: 'Maintenance Calories (kcal)',
            readOnly: true,
        }),
        target_calories: IntegerColumn({
            label: 'Target Calories (kcal)',
            readOnly: true,
        }),
        plan_version: StringColumn({
            label: 'Plan Version',
            maxLength: 20,
        }),
    },
})

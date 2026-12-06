import '@servicenow/sdk/global'
import {
    Table,
    ReferenceColumn,
    IntegerColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_1137390_make_me_wk_plan = Table({
    name: 'x_1137390_make_me_wk_plan',
    label: 'Workout Plan',
    display: 'summary',
    allowWebServiceAccess: true,
    schema: {
        fitness_profile: ReferenceColumn({
            label: 'Fitness Profile',
            referenceTable: 'x_1137390_make_me_fit_profile',
            mandatory: true,
        }),
        summary: StringColumn({
            label: 'Summary',
            maxLength: 200,
        }),
        goal: StringColumn({
            label: 'Goal',
            choices: {
                fat_loss: 'Fat Loss',
                muscle_build: 'Muscle Build',
                gain: 'Weight Gain',
            },
            dropdown: 'dropdown_without_none',
        }),
        days_count: IntegerColumn({
            label: 'Days',
            readOnly: true,
            default: '7',
        }),
        plan_json: StringColumn({
            label: 'Plan Data (JSON)',
            maxLength: 65000,
        }),
    },
})

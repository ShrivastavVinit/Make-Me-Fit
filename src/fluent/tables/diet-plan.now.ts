import '@servicenow/sdk/global'
import {
    Table,
    ReferenceColumn,
    IntegerColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_1137390_make_me_diet_plan = Table({
    name: 'x_1137390_make_me_diet_plan',
    label: 'Diet Plan',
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
        total_calories: IntegerColumn({
            label: 'Target Calories (kcal)',
            readOnly: true,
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

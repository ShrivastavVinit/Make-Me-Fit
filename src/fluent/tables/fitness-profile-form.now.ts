import { Form, default_view } from '@servicenow/sdk/core'

Form({
    table: 'x_1137390_make_me_fit_profile',
    view: default_view,
    sections: [
        {
            caption: 'Fitness Profile',
            content: [
                {
                    layout: 'two-column' as const,
                    leftElements: [
                        { field: 'user', type: 'table_field' as const },
                        { field: 'age', type: 'table_field' as const },
                        { field: 'weight', type: 'table_field' as const },
                        { field: 'meal_preference', type: 'table_field' as const },
                    ],
                    rightElements: [
                        { field: 'gender', type: 'table_field' as const },
                        { field: 'height', type: 'table_field' as const },
                        { field: 'fat_percentage', type: 'table_field' as const },
                        { field: 'goal', type: 'table_field' as const },
                    ],
                },
                {
                    layout: 'two-column' as const,
                    leftElements: [
                        { field: 'bmr', type: 'table_field' as const },
                        { field: 'target_calories', type: 'table_field' as const },
                    ],
                    rightElements: [
                        { field: 'maintenance_calories', type: 'table_field' as const },
                        { field: 'plan_version', type: 'table_field' as const },
                    ],
                },
            ],
        },
        {
            caption: 'Diet Plans',
            content: [
                {
                    layout: 'one-column' as const,
                    elements: [
                        { type: 'list' as const, listType: '12M' as const, listRef: 'x_1137390_make_me_diet_plan.fitness_profile' },
                    ],
                },
            ],
        },
        {
            caption: 'Workout Plans',
            content: [
                {
                    layout: 'one-column' as const,
                    elements: [
                        { type: 'list' as const, listType: '12M' as const, listRef: 'x_1137390_make_me_wk_plan.fitness_profile' },
                    ],
                },
            ],
        },
    ],
})

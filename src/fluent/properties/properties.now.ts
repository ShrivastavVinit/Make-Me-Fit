import { Property } from '@servicenow/sdk/core';
import '@servicenow/sdk/global';

export const activityFactor = Property({
    $id: Now.ID['activity-factor-property'],
    name: 'x_1137390_make_me.activity_factor',
    type: 'string',
    value: '1.55',
    description: 'Activity multiplier for maintenance calories (default: moderate 1.55)',
    roles: { read: ['admin'], write: ['admin'] },
});

export const deltaFatLoss = Property({
    $id: Now.ID['delta-fat-loss-property'],
    name: 'x_1137390_make_me.delta_fat_loss',
    type: 'string',
    value: '-350',
    description: 'Calorie delta for fat loss goal',
    roles: { read: ['admin'], write: ['admin'] },
});

export const deltaMuscleBuild = Property({
    $id: Now.ID['delta-muscle-build-property'],
    name: 'x_1137390_make_me.delta_muscle_build',
    type: 'string',
    value: '300',
    description: 'Calorie delta for muscle building goal',
    roles: { read: ['admin'], write: ['admin'] },
});

export const deltaGain = Property({
    $id: Now.ID['delta-gain-property'],
    name: 'x_1137390_make_me.delta_gain',
    type: 'string',
    value: '400',
    description: 'Calorie delta for weight gain goal',
    roles: { read: ['admin'], write: ['admin'] },
});

export const minCaloriesMale = Property({
    $id: Now.ID['min-calories-male-property'],
    name: 'x_1137390_make_me.min_calories_male',
    type: 'string',
    value: '1500',
    description: 'Minimum calorie floor for males',
    roles: { read: ['admin'], write: ['admin'] },
});

export const minCaloriesFemale = Property({
    $id: Now.ID['min-calories-female-property'],
    name: 'x_1137390_make_me.min_calories_female',
    type: 'string',
    value: '1200',
    description: 'Minimum calorie floor for females',
    roles: { read: ['admin'], write: ['admin'] },
});

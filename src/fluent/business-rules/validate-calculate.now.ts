import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'

BusinessRule({
    $id: Now.ID['validate-and-calculate-br'],
    name: 'Validate and Calculate Fitness Metrics',
    table: 'x_1137390_make_me_fit_profile',
    when: 'before',
    action: ['insert', 'update'],
    order: 100,
    script: `(function executeRule(current, previous) {
        var validator = new x_1137390_make_me.FitnessValidator();
        var data = {
            age: parseInt(current.getValue('age')),
            gender: current.getValue('gender'),
            height: parseInt(current.getValue('height')),
            weight: parseInt(current.getValue('weight')),
            fat_percentage: current.getValue('fat_percentage') ? parseFloat(current.getValue('fat_percentage')) : null,
            meal_preference: current.getValue('meal_preference'),
            goal: current.getValue('goal')
        };
        var result = validator.validate(data);
        if (!result.valid) {
            var msgs = [];
            for (var field in result.errors) {
                if (result.errors.hasOwnProperty(field)) {
                    msgs.push(field + ': ' + result.errors[field]);
                }
            }
            gs.addErrorMessage(msgs.join('; '));
            current.setAbortAction(true);
            return;
        }
        var calculator = new x_1137390_make_me.FitnessCalculator();
        var metrics = calculator.calculateAll(data);
        current.setValue('bmr', metrics.bmr);
        current.setValue('maintenance_calories', metrics.maintenanceCalories);
        current.setValue('target_calories', metrics.targetCalories);
        current.setValue('plan_version', '1.0.0');
    })(current, previous);`,
})

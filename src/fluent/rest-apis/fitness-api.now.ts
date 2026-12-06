import '@servicenow/sdk/global'
import { RestApi, Acl } from '@servicenow/sdk/core'
import { userRole } from '../roles/roles.now'

// ────────────── REST endpoint ACL ──────────────

export const fitnessApiAcl = Acl({
    $id: Now.ID['fitness-api-rest-acl'],
    name: 'make_me_fit',
    type: 'rest_endpoint',
    operation: 'execute',
    roles: [userRole],
    securityAttribute: 'user_is_authenticated',
    description: 'Requires authentication and the Make Me Fit user role to access the REST API',
})

// ────────────── REST API definition ──────────────

RestApi({
    $id: Now.ID['fitness-rest-api'],
    name: 'Make Me Fit API',
    serviceId: 'make_me_fit',
    consumes: 'application/json',
    produces: 'application/json',
    shortDescription: 'REST API for fitness profile management and plan generation',
    enforceAcl: [fitnessApiAcl],
    versions: [
        {
            $id: Now.ID['fitness-api-v1'],
            version: 1,
            isDefault: true,
        },
    ],
    routes: [
        // POST /plan — preview plan (no persist)
        {
            $id: Now.ID['fitness-api-plan-preview'],
            name: 'Plan Preview',
            method: 'POST',
            path: '/plan',
            version: 1,
            script: `(function process(request, response) {
    var helper = new x_1137390_make_me.FitnessResponseHelper();
    try {
        var body = request.body ? request.body.data : {};
        if (!body || typeof body !== 'object') {
            helper.error(response, 'INVALID_INPUT', 'Request body is required', 400);
            return;
        }
        var validator = new x_1137390_make_me.FitnessValidator();
        var result = validator.validate(body);
        if (!result.valid) {
            helper.error(response, 'VALIDATION_ERROR', 'Validation failed', 400, result.errors);
            return;
        }
        var calculator = new x_1137390_make_me.FitnessCalculator();
        var metrics = calculator.calculateAll(body);
        var mealGen = new x_1137390_make_me.FitnessMealPlan();
        var mealPlan = mealGen.generate(metrics.targetCalories, body.meal_preference, body.goal);
        var workoutGen = new x_1137390_make_me.FitnessWorkoutPlan();
        var workoutPlan = workoutGen.generate(body.goal);
        helper.success(response, {
            schemaVersion: 1,
            metrics: metrics,
            mealPlan: mealPlan,
            workoutPlan: workoutPlan,
            disclaimer: 'General guidance only, not medical advice. Consult a professional.'
        });
    } catch (ex) {
        gs.error('[MMF] Plan preview error: ' + ex.message);
        helper.error(response, 'INTERNAL_ERROR', 'An unexpected error occurred', 500);
    }
})(request, response);`,
            shortDescription: 'Generate a fitness plan preview without saving a profile',
        },
        // POST /profile — create profile + plan + child records + PDFs
        {
            $id: Now.ID['fitness-api-profile-create'],
            name: 'Create Profile',
            method: 'POST',
            path: '/profile',
            version: 1,
            script: `(function process(request, response) {
    var helper = new x_1137390_make_me.FitnessResponseHelper();
    try {
        var body = request.body ? request.body.data : {};
        if (!body || typeof body !== 'object') {
            helper.error(response, 'INVALID_INPUT', 'Request body is required', 400);
            return;
        }
        var validator = new x_1137390_make_me.FitnessValidator();
        var result = validator.validate(body);
        if (!result.valid) {
            helper.error(response, 'VALIDATION_ERROR', 'Validation failed', 400, result.errors);
            return;
        }
        var calculator = new x_1137390_make_me.FitnessCalculator();
        var metrics = calculator.calculateAll(body);
        /* 1. Create the fitness profile record */
        var gr = new GlideRecord('x_1137390_make_me_fit_profile');
        gr.initialize();
        gr.setValue('user', gs.getUserID());
        gr.setValue('age', body.age);
        gr.setValue('gender', body.gender);
        gr.setValue('height', body.height);
        gr.setValue('weight', body.weight);
        gr.setValue('meal_preference', body.meal_preference);
        gr.setValue('goal', body.goal);
        gr.setValue('bmr', metrics.bmr);
        gr.setValue('maintenance_calories', metrics.maintenanceCalories);
        gr.setValue('target_calories', metrics.targetCalories);
        gr.setValue('plan_version', '1.0.0');
        if (body.fat_percentage !== undefined && body.fat_percentage !== null && body.fat_percentage !== '') {
            gr.setValue('fat_percentage', body.fat_percentage);
        }
        var sysId = gr.insert();
        if (!sysId) {
            helper.error(response, 'INSERT_FAILED', 'Could not create profile record', 500);
            return;
        }
        /* 2. Generate plans */
        var mealGen = new x_1137390_make_me.FitnessMealPlan();
        var mealPlan = mealGen.generate(metrics.targetCalories, body.meal_preference, body.goal);
        var workoutGen = new x_1137390_make_me.FitnessWorkoutPlan();
        var workoutPlan = workoutGen.generate(body.goal);
        /* 3. Create Diet Plan child record */
        var dietGr = new GlideRecord('x_1137390_make_me_diet_plan');
        dietGr.initialize();
        dietGr.setValue('fitness_profile', sysId);
        dietGr.setValue('summary', metrics.targetCalories + ' kcal/day - 7 day meal plan (' + body.meal_preference + ')');
        dietGr.setValue('total_calories', metrics.targetCalories);
        dietGr.setValue('days_count', 7);
        dietGr.setValue('plan_json', JSON.stringify(mealPlan));
        var dietSysId = dietGr.insert();
        /* 4. Create Workout Plan child record */
        var wkGr = new GlideRecord('x_1137390_make_me_wk_plan');
        wkGr.initialize();
        wkGr.setValue('fitness_profile', sysId);
        wkGr.setValue('summary', '6-day ' + body.goal.replace(/_/g, ' ') + ' workout routine');
        wkGr.setValue('goal', body.goal);
        wkGr.setValue('days_count', 7);
        wkGr.setValue('plan_json', JSON.stringify(workoutPlan));
        var wkSysId = wkGr.insert();
        /* 5. Generate and attach PDFs */
        try {
            var pdfGen = new x_1137390_make_me.FitnessPDFGenerator();
            if (dietSysId) {
                pdfGen.generateDietPlanPDF(String(dietSysId), mealPlan, metrics.targetCalories);
                gs.info('[MMF] Diet plan PDF attached to ' + dietSysId);
            }
            if (wkSysId) {
                pdfGen.generateWorkoutPlanPDF(String(wkSysId), workoutPlan, body.goal);
                gs.info('[MMF] Workout plan PDF attached to ' + wkSysId);
            }
        } catch (pdfErr) {
            gs.error('[MMF] PDF generation failed (non-fatal): ' + pdfErr.message);
        }
        helper.success(response, {
            sys_id: String(sysId),
            diet_plan_id: dietSysId ? String(dietSysId) : null,
            workout_plan_id: wkSysId ? String(wkSysId) : null,
            schemaVersion: 1,
            metrics: metrics,
            mealPlan: mealPlan,
            workoutPlan: workoutPlan,
            disclaimer: 'General guidance only, not medical advice. Consult a professional.'
        }, 201);
    } catch (ex) {
        gs.error('[MMF] Profile create error: ' + ex.message);
        helper.error(response, 'INTERNAL_ERROR', 'An unexpected error occurred', 500);
    }
})(request, response);`,
            shortDescription: 'Create a new fitness profile and generate a plan',
        },
        // GET /profile — list profiles
        {
            $id: Now.ID['fitness-api-profile-list'],
            name: 'List Profiles',
            method: 'GET',
            path: '/profile',
            version: 1,
            script: `(function process(request, response) {
    var helper = new x_1137390_make_me.FitnessResponseHelper();
    try {
        var userId = gs.getUserID();
        var gr = new GlideRecord('x_1137390_make_me_fit_profile');
        gr.addQuery('user', userId);
        gr.orderByDesc('sys_created_on');
        gr.setLimit(25);
        gr.query();
        var profiles = [];
        while (gr.next()) {
            profiles.push({
                sys_id: gr.getUniqueValue(),
                goal: gr.getValue('goal'),
                bmr: parseInt(gr.getValue('bmr'), 10) || 0,
                target_calories: parseInt(gr.getValue('target_calories'), 10) || 0,
                plan_version: gr.getValue('plan_version'),
                created_on: gr.getValue('sys_created_on')
            });
        }
        helper.success(response, {
            profiles: profiles,
            count: profiles.length,
            limit: 25
        });
    } catch (ex) {
        gs.error('[MMF] Profile list error: ' + ex.message);
        helper.error(response, 'INTERNAL_ERROR', 'An unexpected error occurred', 500);
    }
})(request, response);`,
            shortDescription: 'List current user fitness profiles',
        },
        // GET /profile/{id} — get single profile with regenerated plan
        {
            $id: Now.ID['fitness-api-profile-get'],
            name: 'Get Profile',
            method: 'GET',
            path: '/profile/{id}',
            version: 1,
            script: `(function process(request, response) {
    var helper = new x_1137390_make_me.FitnessResponseHelper();
    try {
        var id = request.pathParams.id ? String(request.pathParams.id) : '';
        if (!id) {
            helper.error(response, 'MISSING_PARAM', 'Profile id is required', 400);
            return;
        }
        var gr = new GlideRecord('x_1137390_make_me_fit_profile');
        if (!gr.get(id)) {
            helper.error(response, 'NOT_FOUND', 'Profile not found', 404);
            return;
        }
        var userId = gs.getUserID();
        var profileOwner = gr.getValue('user');
        var isAdmin = gs.hasRole('admin') || gs.hasRole('x_1137390_make_me.admin');
        if (profileOwner != userId && !isAdmin) {
            helper.error(response, 'FORBIDDEN', 'You do not have access to this profile', 403);
            return;
        }
        var data = {
            gender: gr.getValue('gender') || 'male',
            weight: parseInt(gr.getValue('weight'), 10) || 0,
            height: parseInt(gr.getValue('height'), 10) || 0,
            age: parseInt(gr.getValue('age'), 10) || 0,
            goal: gr.getValue('goal') || 'fat_loss',
            meal_preference: gr.getValue('meal_preference') || 'both'
        };
        var calculator = new x_1137390_make_me.FitnessCalculator();
        var metrics = calculator.calculateAll(data);
        var mealGen = new x_1137390_make_me.FitnessMealPlan();
        var mealPlan = mealGen.generate(metrics.targetCalories, data.meal_preference, data.goal);
        var workoutGen = new x_1137390_make_me.FitnessWorkoutPlan();
        var workoutPlan = workoutGen.generate(data.goal);
        helper.success(response, {
            sys_id: id,
            profile: {
                age: data.age,
                gender: data.gender,
                goal: data.goal,
                meal_preference: data.meal_preference,
                plan_version: gr.getValue('plan_version'),
                created_on: gr.getValue('sys_created_on')
            },
            schemaVersion: 1,
            metrics: metrics,
            mealPlan: mealPlan,
            workoutPlan: workoutPlan,
            disclaimer: 'General guidance only, not medical advice. Consult a professional.'
        });
    } catch (ex) {
        gs.error('[MMF] Profile get error: ' + ex.message);
        helper.error(response, 'INTERNAL_ERROR', 'An unexpected error occurred', 500);
    }
})(request, response);`,
            parameters: [
                {
                    $id: Now.ID['fitness-api-profile-get-id-param'],
                    name: 'id',
                    required: true,
                    shortDescription: 'Sys ID of the fitness profile',
                },
            ],
            shortDescription: 'Retrieve a fitness profile with full generated plan',
        },
    ],
})

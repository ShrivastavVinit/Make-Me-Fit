var FitnessPDFGenerator = Class.create();
FitnessPDFGenerator.prototype = {
    initialize: function() {
        this.pdfAPI = new sn_pdfgeneratorutils.PDFGenerationAPI();
    },

    /**
     * Generate a PDF for a 7-day diet/meal plan and attach it to the record.
     * @param {string} planSysId - sys_id of the diet plan record
     * @param {object} mealPlanObj - parsed meal plan object (7 days)
     * @param {number} targetCalories - daily calorie target
     */
    generateDietPlanPDF: function(planSysId, mealPlanObj, targetCalories) {
        var html = this._buildDietHTML(mealPlanObj, targetCalories);
        var filename = 'diet-plan-' + this._getDateStr();
        this.pdfAPI.convertToPDF(html, 'x_1137390_make_me_diet_plan', planSysId, filename);
    },

    /**
     * Generate a PDF for a 7-day workout plan and attach it to the record.
     * @param {string} planSysId - sys_id of the workout plan record
     * @param {object} workoutPlanObj - parsed workout plan object (7 days)
     * @param {string} goal - fitness goal label
     */
    generateWorkoutPlanPDF: function(planSysId, workoutPlanObj, goal) {
        var html = this._buildWorkoutHTML(workoutPlanObj, goal);
        var filename = 'workout-plan-' + this._getDateStr();
        this.pdfAPI.convertToPDF(html, 'x_1137390_make_me_wk_plan', planSysId, filename);
    },

    /**
     * Build self-contained HTML for the diet plan PDF.
     */
    _buildDietHTML: function(mealPlan, targetCalories) {
        var dateStr = this._getDateStr();
        var days = mealPlan.days || mealPlan;

        var html = '';
        html += '<!DOCTYPE html>';
        html += '<html><head><meta charset="utf-8">';
        html += '<style>';
        html += 'body { font-family: Arial, Helvetica, sans-serif; margin: 0; padding: 20px; background: #ffffff; color: #333333; font-size: 12px; }';
        html += 'h1 { text-align: center; color: #2e7d32; margin-bottom: 4px; font-size: 22px; }';
        html += '.subtitle { text-align: center; color: #666666; margin-bottom: 16px; font-size: 13px; }';
        html += '.meta { text-align: center; margin-bottom: 20px; font-size: 13px; }';
        html += '.meta span { margin: 0 12px; }';
        html += 'h2 { color: #2e7d32; border-bottom: 2px solid #2e7d32; padding-bottom: 4px; font-size: 15px; margin-top: 18px; }';
        html += 'table { width: 100%; border-collapse: collapse; margin-bottom: 12px; }';
        html += 'th { background-color: #e8f5e9; color: #2e7d32; text-align: left; padding: 6px 8px; border: 1px solid #c8e6c9; font-size: 11px; }';
        html += 'td { padding: 5px 8px; border: 1px solid #e0e0e0; font-size: 11px; }';
        html += 'tr:nth-child(even) { background-color: #f9f9f9; }';
        html += '.day-total { font-weight: bold; background-color: #e8f5e9; }';
        html += '.footer { margin-top: 24px; padding-top: 12px; border-top: 1px solid #cccccc; font-size: 10px; color: #999999; text-align: center; }';
        html += '</style></head><body>';

        html += '<h1>Make Me Fit &ndash; Diet Plan</h1>';
        html += '<div class="subtitle">Your Personalized 7-Day Meal Plan</div>';
        html += '<div class="meta">';
        html += '<span><strong>Date:</strong> ' + dateStr + '</span>';
        html += '<span><strong>Target Calories:</strong> ' + targetCalories + ' kcal/day</span>';
        html += '</div>';

        for (var i = 0; i < days.length; i++) {
            var day = days[i];
            var dayLabel = day.day || ('Day ' + (i + 1));
            html += '<h2>' + dayLabel + '</h2>';
            html += '<table>';
            html += '<tr><th>Meal</th><th>Food</th><th>Qty</th><th>Calories</th><th>Protein</th><th>Carbs</th><th>Fat</th></tr>';

            var meals = day.meals || [];
            var dayCalories = 0;
            for (var m = 0; m < meals.length; m++) {
                var meal = meals[m];
                var cal = meal.calories || 0;
                dayCalories += cal;
                html += '<tr>';
                html += '<td>' + (meal.meal || meal.type || '') + '</td>';
                html += '<td>' + (meal.food || meal.name || '') + '</td>';
                html += '<td>' + (meal.qty || meal.quantity || '') + '</td>';
                html += '<td>' + cal + ' kcal</td>';
                html += '<td>' + (meal.protein || 0) + 'g</td>';
                html += '<td>' + (meal.carbs || 0) + 'g</td>';
                html += '<td>' + (meal.fat || 0) + 'g</td>';
                html += '</tr>';
            }

            html += '<tr class="day-total">';
            html += '<td colspan="3">Daily Total</td>';
            html += '<td>' + dayCalories + ' kcal</td>';
            html += '<td colspan="3"></td>';
            html += '</tr>';
            html += '</table>';
        }

        html += '<div class="footer">';
        html += '<p><strong>Disclaimer:</strong> This meal plan is generated for informational purposes only. ';
        html += 'Consult a qualified nutritionist or healthcare professional before making dietary changes.</p>';
        html += '<p>Generated by Make Me Fit &bull; ' + dateStr + '</p>';
        html += '</div>';

        html += '</body></html>';
        return html;
    },

    /**
     * Build self-contained HTML for the workout plan PDF.
     */
    _buildWorkoutHTML: function(workoutPlan, goal) {
        var dateStr = this._getDateStr();
        var days = workoutPlan.days || workoutPlan;

        var html = '';
        html += '<!DOCTYPE html>';
        html += '<html><head><meta charset="utf-8">';
        html += '<style>';
        html += 'body { font-family: Arial, Helvetica, sans-serif; margin: 0; padding: 20px; background: #ffffff; color: #333333; font-size: 12px; }';
        html += 'h1 { text-align: center; color: #1565c0; margin-bottom: 4px; font-size: 22px; }';
        html += '.subtitle { text-align: center; color: #666666; margin-bottom: 16px; font-size: 13px; }';
        html += '.meta { text-align: center; margin-bottom: 20px; font-size: 13px; }';
        html += '.meta span { margin: 0 12px; }';
        html += 'h2 { color: #1565c0; border-bottom: 2px solid #1565c0; padding-bottom: 4px; font-size: 15px; margin-top: 18px; }';
        html += 'table { width: 100%; border-collapse: collapse; margin-bottom: 12px; }';
        html += 'th { background-color: #e3f2fd; color: #1565c0; text-align: left; padding: 6px 8px; border: 1px solid #bbdefb; font-size: 11px; }';
        html += 'td { padding: 5px 8px; border: 1px solid #e0e0e0; font-size: 11px; }';
        html += 'tr:nth-child(even) { background-color: #f9f9f9; }';
        html += '.rest-day { padding: 12px; background-color: #fff3e0; border: 1px solid #ffe0b2; border-radius: 4px; text-align: center; color: #e65100; font-weight: bold; margin-bottom: 12px; }';
        html += '.footer { margin-top: 24px; padding-top: 12px; border-top: 1px solid #cccccc; font-size: 10px; color: #999999; text-align: center; }';
        html += '</style></head><body>';

        html += '<h1>Make Me Fit &ndash; Workout Plan</h1>';
        html += '<div class="subtitle">Your Personalized 7-Day Workout Plan</div>';
        html += '<div class="meta">';
        html += '<span><strong>Date:</strong> ' + dateStr + '</span>';
        html += '<span><strong>Goal:</strong> ' + (goal || 'General Fitness') + '</span>';
        html += '</div>';

        for (var i = 0; i < days.length; i++) {
            var day = days[i];
            var dayLabel = day.day || ('Day ' + (i + 1));
            html += '<h2>' + dayLabel + '</h2>';

            var isRest = day.rest || day.isRest || false;
            var exercises = day.exercises || [];

            if (isRest || exercises.length === 0) {
                html += '<div class="rest-day">Rest Day &ndash; Recovery &amp; Stretching</div>';
            } else {
                html += '<table>';
                html += '<tr><th>#</th><th>Exercise</th><th>Sets</th><th>Reps</th><th>Rest</th></tr>';

                for (var e = 0; e < exercises.length; e++) {
                    var ex = exercises[e];
                    html += '<tr>';
                    html += '<td>' + (e + 1) + '</td>';
                    html += '<td>' + (ex.name || ex.exercise || '') + '</td>';
                    html += '<td>' + (ex.sets || '') + '</td>';
                    html += '<td>' + (ex.reps || '') + '</td>';
                    html += '<td>' + (ex.rest || '') + '</td>';
                    html += '</tr>';
                }

                html += '</table>';
            }
        }

        html += '<div class="footer">';
        html += '<p><strong>Disclaimer:</strong> This workout plan is generated for informational purposes only. ';
        html += 'Consult a qualified fitness professional before starting any exercise program.</p>';
        html += '<p>Generated by Make Me Fit &bull; ' + dateStr + '</p>';
        html += '</div>';

        html += '</body></html>';
        return html;
    },

    /**
     * Returns the current date as a YYYY-MM-DD string.
     */
    _getDateStr: function() {
        var gdt = new GlideDateTime();
        return gdt.getDate().getByFormat('yyyy-MM-dd');
    },

    type: 'FitnessPDFGenerator'
};

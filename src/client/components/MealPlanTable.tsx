import React from 'react';

interface Meal {
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
}

interface Day {
    day: number;
    meals: Meal[];
    totals: { calories: number; protein: number; carbs: number; fat: number };
}

interface Props { days: Day[] }

export default function MealPlanTable({ days }: Props) {
    if (!days.length) return <p className="mmf-empty">No meal plan data available.</p>;

    return (
        <div className="mmf-table-wrap">
            {days.map(day => (
                <div key={day.day} className="mmf-meal-day">
                    <h3 className="mmf-meal-day__title">Day {day.day}</h3>
                    <div className="mmf-table-scroll">
                        <table className="mmf-table" aria-label={`Day ${day.day} meal plan`}>
                            <thead>
                                <tr>
                                    <th scope="col">Meal</th>
                                    <th scope="col">Cal</th>
                                    <th scope="col">Protein</th>
                                    <th scope="col">Carbs</th>
                                    <th scope="col">Fat</th>
                                </tr>
                            </thead>
                            <tbody>
                                {day.meals.map((meal, i) => (
                                    <tr key={i}>
                                        <td>{meal.name}</td>
                                        <td>{meal.calories}</td>
                                        <td>{meal.protein}g</td>
                                        <td>{meal.carbs}g</td>
                                        <td>{meal.fat}g</td>
                                    </tr>
                                ))}
                                <tr className="mmf-table__totals">
                                    <td><strong>Daily Total</strong></td>
                                    <td><strong>{day.totals.calories}</strong></td>
                                    <td><strong>{day.totals.protein}g</strong></td>
                                    <td><strong>{day.totals.carbs}g</strong></td>
                                    <td><strong>{day.totals.fat}g</strong></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            ))}
        </div>
    );
}

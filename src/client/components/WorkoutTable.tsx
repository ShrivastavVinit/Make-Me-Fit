import React from 'react';

interface Exercise {
    name: string;
    sets: number;
    reps: string;
    restSec: number;
    notes?: string;
}

interface Day {
    day: number;
    focus: string;
    exercises: Exercise[];
}

interface Props { days: Day[] }

export default function WorkoutTable({ days }: Props) {
    if (!days.length) return <p className="mmf-empty">No workout plan data available.</p>;

    return (
        <div className="mmf-workout">
            {days.map(day => {
                const isRest = day.exercises.length === 0;
                return (
                    <div key={day.day} className={`mmf-workout__day ${isRest ? 'mmf-workout__day--rest' : ''}`}>
                        <h3 className="mmf-workout__title">
                            Day {day.day} — <span className="mmf-workout__focus">{day.focus}</span>
                        </h3>
                        {isRest ? (
                            <p className="mmf-workout__rest-msg">Rest day — recover and stretch!</p>
                        ) : (
                            <div className="mmf-table-scroll">
                                <table className="mmf-table" aria-label={`Day ${day.day} workout`}>
                                    <thead>
                                        <tr>
                                            <th scope="col">Exercise</th>
                                            <th scope="col">Sets</th>
                                            <th scope="col">Reps</th>
                                            <th scope="col">Rest</th>
                                            <th scope="col">Notes</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {day.exercises.map((ex, i) => (
                                            <tr key={i}>
                                                <td>{ex.name}</td>
                                                <td>{ex.sets}</td>
                                                <td>{ex.reps}</td>
                                                <td>{ex.restSec}s</td>
                                                <td>{ex.notes || '—'}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

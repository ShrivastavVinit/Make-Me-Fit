import React, { useState, useEffect, useCallback } from 'react';
import MetricCard from './MetricCard';
import MealPlanTable from './MealPlanTable';
import WorkoutTable from './WorkoutTable';
import LoadingSkeleton from './LoadingSkeleton';
import ErrorState from './ErrorState';
import { getProfile } from '../services/api';
import { navigate } from '../app';

interface Props { id: string; announce: (msg: string) => void }

const GOAL_LABELS: Record<string, string> = {
    fat_loss: 'Fat Loss', muscle_build: 'Muscle Build', gain: 'Weight Gain',
};

export default function ResultsView({ id, announce }: Props) {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<any>(null);
    const [tab, setTab] = useState<'meals' | 'workout'>('meals');

    const load = useCallback(async () => {
        if (!id) { setError({ code: 'NOT_FOUND', message: 'No plan ID provided.' }); setLoading(false); return; }
        setLoading(true); setError(null);
        try {
            const res = await getProfile(id);
            setData(res);
            announce('Results loaded.');
        } catch (err: any) { setError(err); }
        finally { setLoading(false); }
    }, [id, announce]);

    useEffect(() => { load(); }, [load]);

    if (loading) return <LoadingSkeleton />;
    if (error) return <ErrorState error={error} onRetry={load} />;
    if (!data) return null;

    const metrics = data.metrics || {};
    const warnings = metrics.warnings || [];
    const profile = data.profile || {};
    const goalLabel = GOAL_LABELS[profile.goal] || profile.goal || '';

    const handlePrint = () => {
        document.body.classList.add('mmf-printing');
        window.print();
        document.body.classList.remove('mmf-printing');
    };

    return (
        <section className="mmf-results" aria-labelledby="results-heading">
            <h2 id="results-heading" className="mmf-results__heading">Your Fitness Plan</h2>
            <div className="mmf-results__actions no-print">
                <button className="mmf-btn mmf-btn--secondary" onClick={() => navigate('form')} aria-label="Edit inputs">
                    Edit Inputs
                </button>
                <button className="mmf-btn mmf-btn--secondary" onClick={() => navigate('form')} aria-label="Create new plan">
                    New Plan
                </button>
                <button className="mmf-btn mmf-btn--secondary" onClick={handlePrint} aria-label="Download meal plan as PDF">
                    Download Meal Plan
                </button>
            </div>
            {warnings.length > 0 && (
                <div className="mmf-alert mmf-alert--warning no-print" role="alert">
                    {warnings.map((w: string, i: number) => (
                        <p key={i}>{w === 'CALORIE_FLOOR_APPLIED'
                            ? 'A minimum calorie floor was applied for safety.'
                            : w}</p>
                    ))}
                </div>
            )}
            <div className="mmf-results__summary">
                <MetricCard title="BMR" value={metrics.bmr} unit="cal/day" description="Basal Metabolic Rate" />
                <MetricCard title="Maintenance" value={metrics.maintenanceCalories} unit="cal/day" description="Calories to maintain weight" />
                <MetricCard title="Target" value={metrics.targetCalories} unit="cal/day"
                    description={`Calories for your ${goalLabel} goal`} />
            </div>
            <div className="mmf-tabs no-print" role="tablist" aria-label="Plan sections">
                <button role="tab" aria-selected={tab === 'meals'} id="tab-meals" aria-controls="panel-meals"
                    className={`mmf-tab ${tab === 'meals' ? 'mmf-tab--active' : ''}`}
                    onClick={() => setTab('meals')}>Meal Plan</button>
                <button role="tab" aria-selected={tab === 'workout'} id="tab-workout" aria-controls="panel-workout"
                    className={`mmf-tab ${tab === 'workout' ? 'mmf-tab--active' : ''}`}
                    onClick={() => setTab('workout')}>Workout Plan</button>
            </div>
            <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
                {tab === 'meals'
                    ? <MealPlanTable days={data.mealPlan?.days || []} />
                    : <WorkoutTable days={data.workoutPlan?.days || []} />}
            </div>
            <div className="mmf-print-only">
                <MealPlanTable days={data.mealPlan?.days || []} />
            </div>
        </section>
    );
}

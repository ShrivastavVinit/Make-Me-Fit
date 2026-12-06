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

/* Sparkle / celebration icon */
const SparkleIcon = () => (
    <svg className="mmf-results__sparkle" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <defs>
            <linearGradient id="mmf-sparkle-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4fc3f7" />
                <stop offset="100%" stopColor="#7c4dff" />
            </linearGradient>
        </defs>
        <path fill="url(#mmf-sparkle-grad)"
            d="M12 2l2.09 6.26L20.18 10l-6.09 1.74L12 18l-2.09-6.26L3.82 10l6.09-1.74L12 2z" />
        <circle cx="19" cy="5" r="1.5" fill="url(#mmf-sparkle-grad)" opacity="0.6" />
        <circle cx="5" cy="19" r="1" fill="url(#mmf-sparkle-grad)" opacity="0.4" />
    </svg>
);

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
            <h2 id="results-heading" className="mmf-results__heading">
                Your Fitness Plan
                <SparkleIcon />
            </h2>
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

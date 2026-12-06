import React, { useState, useRef, useEffect } from 'react';
import FormField from './FormField';
import { validateField, validateAll } from '../utils/validation';
import { createProfile } from '../services/api';
import { navigate } from '../app';

const GENDERS = [['male', 'Male'], ['female', 'Female']];
const MEALS = [
    ['veg', 'Vegetarian'],
    ['non_veg', 'Non-Vegetarian'],
    ['both', 'Both'],
];
const GOALS = [
    ['fat_loss', 'Fat Loss'],
    ['muscle_build', 'Muscle Build'],
    ['gain', 'Weight Gain'],
];
const INIT: Record<string, string> = {
    age: '', gender: 'male', height: '', weight: '',
    fat_percentage: '', meal_preference: 'both', goal: 'fat_loss',
};

interface Props { announce: (msg: string) => void }

/* Decorative fitness-themed SVG */
const HeroSvg = () => (
    <svg className="mmf-form-view__hero" viewBox="0 0 200 60" width="200" height="60" aria-hidden="true">
        <defs>
            <linearGradient id="mmf-hero-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#4fc3f7" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#7c4dff" stopOpacity="0.6" />
            </linearGradient>
        </defs>
        {/* Running figure silhouette */}
        <circle cx="45" cy="12" r="6" fill="url(#mmf-hero-grad)" />
        <path d="M38 22 L45 18 L52 22 L48 35 L55 50 L50 51 L45 38 L40 51 L35 50 L42 35 Z"
            fill="url(#mmf-hero-grad)" />
        <path d="M38 25 L28 30 M52 25 L60 20" stroke="url(#mmf-hero-grad)"
            strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Decorative lines */}
        <line x1="80" y1="30" x2="190" y2="30" stroke="url(#mmf-hero-grad)"
            strokeWidth="1" strokeDasharray="4 4" opacity="0.4" />
        <line x1="80" y1="35" x2="160" y2="35" stroke="url(#mmf-hero-grad)"
            strokeWidth="1" strokeDasharray="4 4" opacity="0.25" />
    </svg>
);

export default function FormView({ announce }: Props) {
    const [form, setForm] = useState({ ...INIT });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState('');
    const dirty = useRef(false);

    useEffect(() => {
        const warn = (e: BeforeUnloadEvent) => {
            if (dirty.current) { e.preventDefault(); e.returnValue = ''; }
        };
        window.addEventListener('beforeunload', warn);
        return () => window.removeEventListener('beforeunload', warn);
    }, []);

    const set = (name: string, val: string) => {
        dirty.current = true;
        setForm(f => ({ ...f, [name]: val }));
        if (errors[name]) setErrors(e => { const c = { ...e }; delete c[name]; return c; });
    };

    const blur = (name: string) => {
        const err = validateField(name, form[name]);
        if (err) setErrors(e => ({ ...e, [name]: err }));
    };

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setServerError('');
        const errs = validateAll(form);
        if (Object.keys(errs).length) { setErrors(errs); announce('Please fix form errors.'); return; }
        setLoading(true);
        try {
            const payload: Record<string, any> = {
                age: Number(form.age),
                gender: form.gender,
                height: Number(form.height),
                weight: Number(form.weight),
                meal_preference: form.meal_preference,
                goal: form.goal,
            };
            if (form.fat_percentage) {
                payload.fat_percentage = Number(form.fat_percentage);
            }
            const data = await createProfile(payload);
            dirty.current = false;
            announce('Plan created successfully!');
            navigate('results', { id: data.sys_id });
        } catch (err: any) {
            if (err.fields) { setErrors(err.fields); announce('Validation errors from server.'); }
            else { setServerError(err.message || 'An error occurred.'); announce(err.message); }
        } finally { setLoading(false); }
    };

    const inp = (name: string, label: string, req?: boolean, ph?: string) => (
        <FormField label={label} name={name} error={errors[name]} required={req}>
            <input id={name} name={name} type="number" className="mmf-input"
                value={form[name]} onChange={e => set(name, e.target.value)}
                onBlur={() => blur(name)} placeholder={ph} disabled={loading}
                aria-invalid={!!errors[name] || undefined}
                aria-describedby={errors[name] ? `${name}-error` : undefined} />
        </FormField>
    );

    const sel = (name: string, label: string, opts: string[][]) => (
        <FormField label={label} name={name} error={errors[name]} required>
            <select id={name} name={name} className="mmf-select" value={form[name]}
                onChange={e => set(name, e.target.value)} disabled={loading}
                aria-invalid={!!errors[name] || undefined}>
                {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
        </FormField>
    );

    return (
        <section className="mmf-form-view" aria-labelledby="form-heading">
            <HeroSvg />
            <h2 id="form-heading" className="mmf-form-view__heading">Create Your Fitness Plan</h2>
            {serverError && <div className="mmf-alert mmf-alert--danger" role="alert">{serverError}</div>}
            <form onSubmit={submit} noValidate className="mmf-form">
                <div className="mmf-form__grid">
                    {inp('age', 'Age', true, '25')}
                    {sel('gender', 'Gender', GENDERS)}
                    {inp('height', 'Height (cm)', true, '175')}
                    {inp('weight', 'Weight (kg)', true, '70')}
                    {inp('fat_percentage', 'Body Fat %', false, 'Optional')}
                    {sel('meal_preference', 'Meal Preference', MEALS)}
                    {sel('goal', 'Goal', GOALS)}
                </div>
                <button type="submit" className="mmf-btn mmf-btn--gradient mmf-form__submit"
                    disabled={loading} aria-label="Generate fitness plan">
                    {loading
                        ? <><span className="mmf-spinner" aria-hidden="true" /> Generating…</>
                        : 'Generate Plan'}
                </button>
            </form>
        </section>
    );
}

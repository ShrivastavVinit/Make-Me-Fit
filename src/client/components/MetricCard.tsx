import React from 'react';

interface Props {
    title: string;
    value: number | string;
    unit?: string;
    description?: string;
    icon?: React.ReactNode;
    floatClass?: string;
}

/* Gradient inline SVG icons for metric types */
const FlameIcon = () => (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
        <defs>
            <linearGradient id="mmf-flame-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4fc3f7" />
                <stop offset="100%" stopColor="#7c4dff" />
            </linearGradient>
        </defs>
        <path fill="url(#mmf-flame-grad)"
            d="M12 23c-4.97 0-9-3.58-9-8 0-3.07 2.14-6.09 4-7.87.68-.65 1.78-.2 1.84.75.05.8.25
               1.57.61 2.27C10.73 7.46 12 4.15 12 1c0 0 9 5.05 9 14 0 4.42-4.03 8-9 8zm0-2c3.86
               0 7-2.69 7-6 0-5.76-4.6-9.65-6.15-10.83-.27 3.06-2.2 5.84-4.57 7.73a.49.49 0
               01-.79-.35c-.16-1.57-.61-3.07-1.33-4.42C4.87 9.17 5 11.1 5 13c0 3.86 3.14 6 7 6z" />
    </svg>
);

const GaugeIcon = () => (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
        <defs>
            <linearGradient id="mmf-gauge-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4fc3f7" />
                <stop offset="100%" stopColor="#7c4dff" />
            </linearGradient>
        </defs>
        <path fill="url(#mmf-gauge-grad)"
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41
               0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v5.41l3.29 3.3-1.41
               1.41L11 13.59V7z" />
    </svg>
);

const TargetIcon = () => (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
        <defs>
            <linearGradient id="mmf-target-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4fc3f7" />
                <stop offset="100%" stopColor="#7c4dff" />
            </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="10" fill="none" stroke="url(#mmf-target-grad)" strokeWidth="2" />
        <circle cx="12" cy="12" r="6" fill="none" stroke="url(#mmf-target-grad)" strokeWidth="2" />
        <circle cx="12" cy="12" r="2" fill="url(#mmf-target-grad)" />
    </svg>
);

const METRIC_ICONS: Record<string, React.ReactNode> = {
    'BMR': <FlameIcon />,
    'Maintenance': <GaugeIcon />,
    'Target': <TargetIcon />,
};

const FLOAT_CLASSES: Record<string, string> = {
    'BMR': 'mmf-card--float-1',
    'Maintenance': 'mmf-card--float-2',
    'Target': 'mmf-card--float-3',
};

export default function MetricCard({ title, value, unit, description, icon, floatClass }: Props) {
    const metricIcon = METRIC_ICONS[title] || icon;
    const floatCls = floatClass || FLOAT_CLASSES[title] || '';

    return (
        <div className={`mmf-card ${floatCls}`}>
            {metricIcon && <div className="mmf-card__icon" aria-hidden="true">{metricIcon}</div>}
            <h3 className="mmf-card__title">{title}</h3>
            <p className="mmf-card__value">
                {typeof value === 'number' ? value.toLocaleString() : value}
                {unit && <span className="mmf-card__unit"> {unit}</span>}
            </p>
            {description && <p className="mmf-card__desc">{description}</p>}
        </div>
    );
}

import React from 'react';

interface Props {
    title: string;
    value: number | string;
    unit?: string;
    description?: string;
    icon?: React.ReactNode;
}

export default function MetricCard({ title, value, unit, description, icon }: Props) {
    return (
        <div className="mmf-card">
            {icon && <div className="mmf-card__icon" aria-hidden="true">{icon}</div>}
            <h3 className="mmf-card__title">{title}</h3>
            <p className="mmf-card__value">
                {typeof value === 'number' ? value.toLocaleString() : value}
                {unit && <span className="mmf-card__unit"> {unit}</span>}
            </p>
            {description && <p className="mmf-card__desc">{description}</p>}
        </div>
    );
}

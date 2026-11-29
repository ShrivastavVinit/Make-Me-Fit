import React from 'react';

interface Props {
    label: string;
    name: string;
    error?: string;
    required?: boolean;
    children: React.ReactNode;
}

export default function FormField({ label, name, error, required, children }: Props) {
    const errId = `${name}-error`;
    return (
        <div className={`mmf-field ${error ? 'mmf-field--error' : ''}`}>
            <label className="mmf-field__label" htmlFor={name}>
                {label}
                {required && <span aria-hidden="true"> *</span>}
            </label>
            {children}
            {error && (
                <p className="mmf-field__error" id={errId} role="alert">
                    {error}
                </p>
            )}
        </div>
    );
}

import React from 'react';

export default function LoadingSkeleton() {
    return (
        <div className="mmf-skeleton" aria-busy="true" aria-label="Loading content" role="status">
            <div className="mmf-skeleton__row mmf-skeleton__row--wide" />
            <div className="mmf-skeleton__cards">
                {[1, 2, 3].map(i => (
                    <div key={i} className="mmf-skeleton__card" />
                ))}
            </div>
            <div className="mmf-skeleton__row" />
            <div className="mmf-skeleton__row mmf-skeleton__row--narrow" />
            <div className="mmf-skeleton__row" />
        </div>
    );
}

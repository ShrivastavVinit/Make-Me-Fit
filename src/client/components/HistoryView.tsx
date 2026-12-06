import React, { useState, useEffect, useCallback } from 'react';
import LoadingSkeleton from './LoadingSkeleton';
import ErrorState from './ErrorState';
import { listProfiles } from '../services/api';
import { navigate } from '../app';

interface Props { announce: (msg: string) => void }

/* Enhanced empty-state clipboard illustration */
const EmptyClipboardSvg = () => (
    <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true" className="mmf-empty-state__icon">
        <defs>
            <linearGradient id="mmf-clip-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4fc3f7" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#7c4dff" stopOpacity="0.5" />
            </linearGradient>
        </defs>
        {/* Clipboard body */}
        <rect x="18" y="14" width="44" height="56" rx="4" fill="none"
            stroke="url(#mmf-clip-grad)" strokeWidth="2" />
        {/* Clip top */}
        <rect x="28" y="8" width="24" height="12" rx="3" fill="none"
            stroke="url(#mmf-clip-grad)" strokeWidth="2" />
        {/* Lines representing content */}
        <line x1="28" y1="32" x2="52" y2="32" stroke="url(#mmf-clip-grad)"
            strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        <line x1="28" y1="40" x2="48" y2="40" stroke="url(#mmf-clip-grad)"
            strokeWidth="2" strokeLinecap="round" opacity="0.4" />
        <line x1="28" y1="48" x2="44" y2="48" stroke="url(#mmf-clip-grad)"
            strokeWidth="2" strokeLinecap="round" opacity="0.3" />
        {/* Decorative plus */}
        <circle cx="62" cy="60" r="8" fill="none" stroke="url(#mmf-clip-grad)"
            strokeWidth="1.5" opacity="0.4" />
        <line x1="62" y1="56" x2="62" y2="64" stroke="url(#mmf-clip-grad)"
            strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
        <line x1="58" y1="60" x2="66" y2="60" stroke="url(#mmf-clip-grad)"
            strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    </svg>
);

export default function HistoryView({ announce }: Props) {
    const [items, setItems] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<any>(null);

    const load = useCallback(async () => {
        setLoading(true); setError(null);
        try {
            const data = await listProfiles();
            setItems(Array.isArray(data) ? data : data?.profiles || []);
            announce('History loaded.');
        } catch (err: any) { setError(err); }
        finally { setLoading(false); }
    }, [announce]);

    useEffect(() => { load(); }, [load]);

    if (loading) return <LoadingSkeleton />;
    if (error) return <ErrorState error={error} onRetry={load} />;

    return (
        <section className="mmf-history" aria-labelledby="history-heading">
            <div className="mmf-history__header">
                <h2 id="history-heading">Plan History</h2>
                <button className="mmf-btn mmf-btn--primary" onClick={() => navigate('form')}
                    aria-label="Create new fitness plan">Create New</button>
            </div>
            {items.length === 0 ? (
                <div className="mmf-empty-state" role="status">
                    <EmptyClipboardSvg />
                    <p>No plans yet. Create your first fitness plan!</p>
                </div>
            ) : (
                <ul className="mmf-history__list" role="list">
                    {items.map((item: any) => (
                        <li key={item.sys_id} className="mmf-history__item">
                            <button className="mmf-history__link"
                                onClick={() => navigate('results', { id: item.sys_id })}
                                aria-label={`View plan from ${item.created_on || 'unknown date'}`}>
                                <span className="mmf-history__date">
                                    {item.created_on || 'Unknown date'}
                                </span>
                                <span className="mmf-badge">{item.goal || '—'}</span>
                                <span className="mmf-history__detail">
                                    BMR: {item.bmr || '—'} | Target: {item.target_calories || '—'} cal
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

import React, { useState, useEffect, useCallback } from 'react';
import LoadingSkeleton from './LoadingSkeleton';
import ErrorState from './ErrorState';
import { listProfiles } from '../services/api';
import { navigate } from '../app';

interface Props { announce: (msg: string) => void }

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
                    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"
                        className="mmf-empty-state__icon">
                        <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor"
                            strokeWidth="2" opacity="0.3" />
                        <path d="M22 34 l6 6 l14-14" fill="none" stroke="currentColor"
                            strokeWidth="3" strokeLinecap="round" />
                    </svg>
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

import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import FormView from './components/FormView';
import ResultsView from './components/ResultsView';
import HistoryView from './components/HistoryView';
import Disclaimer from './components/Disclaimer';

type View = 'form' | 'results' | 'history';

function getRoute() {
    const p = new URLSearchParams(window.location.search);
    return { view: (p.get('view') || 'form') as View, id: p.get('id') || '' };
}

export function navigate(view: string, params?: Record<string, string>) {
    const url = new URL(window.location.href);
    url.searchParams.set('view', view);
    url.searchParams.delete('id');
    if (params) {
        Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
    }
    window.history.pushState({}, '', url.toString());
    window.dispatchEvent(new PopStateEvent('popstate'));
}

const TITLES: Record<View, string> = {
    form: 'New Plan — Make Me Fit',
    results: 'Your Results — Make Me Fit',
    history: 'History — Make Me Fit',
};

export default function App() {
    const [route, setRoute] = useState(getRoute);
    const [announcement, setAnnouncement] = useState('');

    useEffect(() => {
        const onPop = () => setRoute(getRoute());
        window.addEventListener('popstate', onPop);
        return () => window.removeEventListener('popstate', onPop);
    }, []);

    useEffect(() => {
        document.title = TITLES[route.view] || 'Make Me Fit';
    }, [route.view]);

    const announce = useCallback((msg: string) => {
        setAnnouncement('');
        requestAnimationFrame(() => setAnnouncement(msg));
    }, []);

    return (
        <>
            {/* Floating background orbs */}
            <div className="mmf-bg-orbs" aria-hidden="true">
                <div className="mmf-bg-orbs__orb mmf-bg-orbs__orb--1" />
                <div className="mmf-bg-orbs__orb mmf-bg-orbs__orb--2" />
                <div className="mmf-bg-orbs__orb mmf-bg-orbs__orb--3" />
                <div className="mmf-bg-orbs__orb mmf-bg-orbs__orb--4" />
            </div>
            <div className="mmf">
                <Header currentView={route.view} />
                <main className="mmf__main">
                    <div aria-live="polite" aria-atomic="true" className="mmf__sr-only">
                        {announcement}
                    </div>
                    {route.view === 'form' && <FormView announce={announce} />}
                    {route.view === 'results' && <ResultsView id={route.id} announce={announce} />}
                    {route.view === 'history' && <HistoryView announce={announce} />}
                </main>
                <Disclaimer />
            </div>
        </>
    );
}

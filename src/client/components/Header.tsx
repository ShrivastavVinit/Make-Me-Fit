import React from 'react';
import { navigate } from '../app';

interface Props {
    currentView: string;
}

export default function Header({ currentView }: Props) {
    return (
        <header className="mmf-header no-print">
            <div className="mmf-header__brand">
                <svg
                    className="mmf-header__icon"
                    viewBox="0 0 24 24"
                    width="28"
                    height="28"
                    aria-hidden="true"
                >
                    <defs>
                        <linearGradient id="mmf-icon-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#4fc3f7" />
                            <stop offset="100%" stopColor="#7c4dff" />
                        </linearGradient>
                    </defs>
                    <path
                        fill="url(#mmf-icon-grad)"
                        d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43
                           10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14
                           l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43
                           15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14
                           1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"
                    />
                </svg>
                <h1 className="mmf-header__title">Make Me Fit</h1>
            </div>
            <nav className="mmf-header__nav" aria-label="Main navigation">
                <button
                    className={`mmf-header__btn ${currentView === 'form' ? 'mmf-header__btn--active' : ''}`}
                    onClick={() => navigate('form')}
                    aria-current={currentView === 'form' ? 'page' : undefined}
                >
                    New Plan
                </button>
                <button
                    className={`mmf-header__btn ${currentView === 'history' ? 'mmf-header__btn--active' : ''}`}
                    onClick={() => navigate('history')}
                    aria-current={currentView === 'history' ? 'page' : undefined}
                >
                    History
                </button>
            </nav>
        </header>
    );
}

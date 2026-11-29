import React from 'react';
import { navigate } from '../app';

interface Props {
    error: any;
    onRetry?: () => void;
}

const MESSAGES: Record<string, { title: string; detail: string }> = {
    AUTH: { title: 'Session Expired', detail: 'Please reload the page to sign in again.' },
    FORBIDDEN: { title: 'Access Denied', detail: 'You do not have permission to view this resource.' },
    NOT_FOUND: { title: 'Not Found', detail: 'This plan could not be found. It may have been deleted.' },
    NETWORK: { title: 'Connection Error', detail: 'Check your internet connection and try again.' },
    TIMEOUT: { title: 'Request Timeout', detail: 'The server took too long to respond. Please try again.' },
};

export default function ErrorState({ error, onRetry }: Props) {
    const code = error?.code || 'UNKNOWN';
    const info = MESSAGES[code] || {
        title: 'Something Went Wrong',
        detail: error?.message || 'An unexpected error occurred.',
    };
    const isAuth = code === 'AUTH';

    return (
        <div className="mmf-error" role="alert">
            <h2 className="mmf-error__title">{info.title}</h2>
            <p className="mmf-error__detail">{info.detail}</p>
            <div className="mmf-error__actions">
                {isAuth ? (
                    <button className="mmf-btn mmf-btn--primary" onClick={() => window.location.reload()}
                        aria-label="Reload page to sign in">Reload Page</button>
                ) : (
                    <>
                        {onRetry && (
                            <button className="mmf-btn mmf-btn--primary" onClick={onRetry}
                                aria-label="Retry loading">Try Again</button>
                        )}
                        <button className="mmf-btn mmf-btn--secondary" onClick={() => navigate('form')}
                            aria-label="Go back to form">Go to Form</button>
                    </>
                )}
            </div>
        </div>
    );
}

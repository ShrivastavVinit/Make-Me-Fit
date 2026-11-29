declare global {
    interface Window { g_ck?: string }
}

const BASE = '/api/x_1137390_make_me/v1/make_me_fit';
const TIMEOUT = 30000;

export interface ApiError {
    code: string;
    message: string;
    fields?: Record<string, string>;
}

function getHeaders(): Record<string, string> {
    const h: Record<string, string> = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    };
    if (window.g_ck) h['X-UserToken'] = window.g_ck;
    return h;
}

/**
 * Unwrap ServiceNow Scripted REST response envelope.
 * ServiceNow wraps setBody() output in { result: ... }.
 */
function unwrap(json: any): any {
    if (json && typeof json === 'object' && 'result' in json) {
        return json.result;
    }
    return json;
}

async function request<T>(path: string, opts: RequestInit = {}): Promise<T> {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT);
    try {
        const res = await fetch(`${BASE}${path}`, {
            ...opts,
            headers: getHeaders(),
            signal: ctrl.signal,
        });
        if (res.status === 401) {
            throw { code: 'AUTH', message: 'Session expired. Please reload the page.' } as ApiError;
        }
        if (res.status === 403) {
            throw { code: 'FORBIDDEN', message: 'You do not have permission to perform this action.' } as ApiError;
        }
        if (res.status === 404) {
            throw { code: 'NOT_FOUND', message: 'The requested resource was not found.' } as ApiError;
        }
        const raw = await res.json();
        const json = unwrap(raw);
        if (json && json.status === 'error') {
            const err = json.error || { code: 'SERVER', message: 'Server error.' };
            throw err as ApiError;
        }
        /* success envelope: { status: 'success', data: {...} } */
        return (json && json.data !== undefined ? json.data : json) as T;
    } catch (err: any) {
        if (err && err.code) throw err;
        if (err?.name === 'AbortError') {
            throw { code: 'TIMEOUT', message: 'Request timed out. Please try again.' } as ApiError;
        }
        throw { code: 'NETWORK', message: 'Network error. Check your connection.' } as ApiError;
    } finally {
        clearTimeout(timer);
    }
}

export function previewPlan(data: Record<string, any>): Promise<any> {
    return request('/plan', { method: 'POST', body: JSON.stringify(data) });
}

export function createProfile(data: Record<string, any>): Promise<any> {
    return request('/profile', { method: 'POST', body: JSON.stringify(data) });
}

export function listProfiles(): Promise<any> {
    return request('/profile');
}

export function getProfile(id: string): Promise<any> {
    return request(`/profile/${encodeURIComponent(id)}`);
}

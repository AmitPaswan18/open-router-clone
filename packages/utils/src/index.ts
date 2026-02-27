/**
 * Shared utility functions for the OpenRouter Clone monorepo.
 */

// ---- Type helpers ----
export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;

// ---- API helpers ----
export function buildUrl(base: string, path: string, params?: Record<string, string>): string {
    const url = new URL(path, base);
    if (params) {
        Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
    }
    return url.toString();
}

// ---- String helpers ----
export function capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export function slugify(str: string): string {
    return str
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\w-]+/g, '');
}

// ---- Number helpers ----
export function formatNumber(num: number, decimals = 2): string {
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(decimals)}M`;
    if (num >= 1_000) return `${(num / 1_000).toFixed(decimals)}K`;
    return num.toFixed(decimals);
}

// ---- Token helpers (for LLM pricing) ----
export function calculateCost(tokens: number, pricePerMillion: number): number {
    return (tokens / 1_000_000) * pricePerMillion;
}

// ---- Date helpers ----
export function formatDate(date: Date | string): string {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    }).format(new Date(date));
}

// ---- Error helpers ----
export function isError(value: unknown): value is Error {
    return value instanceof Error;
}

export function getErrorMessage(error: unknown): string {
    if (isError(error)) return error.message;
    if (typeof error === 'string') return error;
    return 'An unexpected error occurred';
}

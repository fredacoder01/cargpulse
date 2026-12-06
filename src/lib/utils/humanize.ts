/** "IN_TRANSIT" → "In transit"; leaves already-readable text alone. */
export function humanize(value?: string | null, fallback = "—"): string {
    if (!value) return fallback;
    if (!/^[A-Z0-9_]+$/.test(value)) return value;
    const words = value.toLowerCase().replace(/_/g, " ");
    return words.charAt(0).toUpperCase() + words.slice(1);
}

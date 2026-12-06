"use client";

/** Flat shipment-status palette shared by admin tables, filters and charts. */
export const SHIPMENT_STATUS_META = [
    { key: "PENDING", label: "Pending", dot: "#a8a29e", pill: "bg-stone-100 text-stone-700" },
    { key: "DISPATCHED", label: "Dispatched", dot: "#7dd3fc", pill: "bg-sky-50 text-sky-800" },
    { key: "IN_TRANSIT", label: "In transit", dot: "#0ea5e9", pill: "bg-sky-50 text-sky-800" },
    { key: "ARRIVED", label: "Arrived", dot: "#818cf8", pill: "bg-indigo-50 text-indigo-800" },
    { key: "CUSTOMS", label: "Customs", dot: "#ff5a00", pill: "bg-amber-50 text-amber-800" },
    { key: "DELIVERED", label: "Delivered", dot: "#5c5651", pill: "bg-[var(--brand-navy-50)] text-[var(--brand-navy)]" },
    { key: "CANCELLED", label: "Cancelled", dot: "#d6d3d1", pill: "bg-stone-100 text-stone-500" },
] as const;

export const shipmentStatusMeta = (s?: string) =>
    SHIPMENT_STATUS_META.find((m) => m.key === s) ?? {
        key: s ?? "",
        label: s ?? "—",
        dot: "#d6d3d1",
        pill: "bg-stone-100 text-stone-600",
    };

export function StatusPill({ status }: { status?: string }) {
    const m = shipmentStatusMeta(status);
    return (
        <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${m.pill}`}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: m.dot }} aria-hidden />
            {m.label}
        </span>
    );
}

"use client";

import React from "react";

/** Maps legacy color names to restrained tones: color only when it means something. */
const toneFor = (color?: string) => {
    switch (color) {
        case "red":
            return "bg-[var(--accent-red-50)] text-[var(--accent-red)]";
        case "yellow":
        case "orange":
            return "bg-amber-50 text-amber-700";
        case "green":
            return "bg-[var(--brand-navy-50)] text-[var(--brand-navy)]";
        default:
            return "bg-[var(--surface-muted)] text-[var(--text-muted)]";
    }
};

export function StatCard({
    title,
    value,
    icon,
    color,
    hint,
}: {
    title: string;
    value: React.ReactNode;
    icon?: React.ReactNode;
    color?: string;
    hint?: React.ReactNode;
}) {
    return (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-white p-5">
            <div className="flex items-center justify-between gap-3">
                <p className="text-[13px] text-[var(--text-muted)]">{title}</p>
                {icon && (
                    <span className={`grid h-8 w-8 place-items-center rounded-lg [&_svg]:h-4 [&_svg]:w-4 ${toneFor(color)}`}>
                        {icon}
                    </span>
                )}
            </div>
            <p className="mt-2 text-[28px] font-semibold leading-none tabular-nums tracking-[-0.02em] text-[var(--text-strong)]">
                {value}
            </p>
            {hint && <p className="mt-2 text-xs text-[var(--text-faint)]">{hint}</p>}
        </div>
    );
}

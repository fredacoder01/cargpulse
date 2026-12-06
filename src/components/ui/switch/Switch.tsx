"use client";

import React from "react";

interface SwitchProps {
    label?: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    color?: string;
    className?: string;
    disabled?: boolean;
}

export const Switch: React.FC<SwitchProps> = ({
    label,
    checked,
    onChange,
    color: colorProp = "var(--brand-primary)",
    className = "",
    disabled = false,
}) => {
    // Accept Mantine-style color names used across the admin (e.g. "brandOrange").
    const color = /^(brandOrange|brandPurple)$/.test(colorProp) ? "var(--brand-navy)" : colorProp;
    return (
        <label className={`flex items-center gap-2 cursor-pointer ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}>
            <div className="relative inline-flex items-center">
                <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => onChange(e.target.checked)}
                    disabled={disabled}
                    className="sr-only"
                />
                <div
                    className={`h-5 w-9 rounded-full transition-colors ${checked ? "" : "bg-[var(--border-strong)]"}`}
                    style={checked ? { backgroundColor: color } : undefined}
                >
                    <div
                        className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${checked ? "translate-x-4" : ""}`}
                    />
                </div>
            </div>
            {label && (
                <span className="text-[13px] text-[var(--text-strong)]">{label}</span>
            )}
        </label>
    );
};




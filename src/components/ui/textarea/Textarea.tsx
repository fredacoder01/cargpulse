"use client";

import React from "react";

interface TextareaProps
    extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange" | "value"> {
    label?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    onBlur?: () => void;
    error?: string;
    required?: boolean;
    minRows?: number;
    helperText?: string;
    className?: string;
    id?: string;
}

export const Textarea: React.FC<TextareaProps> = ({
    label,
    placeholder,
    value,
    onChange,
    onBlur,
    error,
    required,
    minRows = 3,
    helperText,
    disabled = false,
    className = "",
    id,
    ...rest
}) => {
    const textareaId =
        id || (label ? `textarea-${label.toLowerCase().replace(/\s+/g, "-")}` : undefined);

    const describedBy = error
        ? `${textareaId}-error`
        : helperText
            ? `${textareaId}-helper`
            : undefined;

    return (
        <div className={className}>
            {label ? (
                <label
                    htmlFor={textareaId}
                    className="mb-1 block text-[13px] font-medium text-[var(--text-strong)]"
                >
                    {label}
                    {required ? <span className="ml-1 text-[var(--accent-red)]">*</span> : null}
                </label>
            ) : null}

            <textarea
                id={textareaId}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                placeholder={placeholder}
                rows={minRows}
                required={required}
                disabled={disabled}
                aria-invalid={error ? "true" : "false"}
                aria-describedby={describedBy}
                className={[
                    "w-full rounded-lg border px-3 py-2.5 text-[13px] transition-all duration-200",
                    "bg-[var(--surface-card)] text-[var(--text-strong)] placeholder:text-[var(--text-faint)]",
                    "focus:outline-none focus:ring-2 focus:ring-4 focus:ring-[var(--brand-navy)]/10 focus:border-[var(--brand-navy)]",
                    "resize-y",
                    disabled ? "opacity-60 cursor-not-allowed bg-[var(--surface-muted)]" : "",
                    error
                        ? "border-[var(--accent-red)] focus:border-[var(--accent-red)] focus:ring-[var(--accent-red)]/20"
                        : "border-[var(--border-strong)] hover:border-[var(--text-faint)]/60 shadow-[0_1px_1px_rgba(26, 23, 21,0.03)]",
                ].join(" ")}
                {...rest}
            />

            {error ? (
                <p id={`${textareaId}-error`} className="mt-1 text-xs text-[var(--accent-red)]" role="alert">
                    {error}
                </p>
            ) : helperText ? (
                <p id={`${textareaId}-helper`} className="mt-1 text-xs text-[var(--text-muted)]">
                    {helperText}
                </p>
            ) : null}
        </div>
    );
};

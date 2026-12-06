"use client";

import React from "react";

interface TextInputProps
    extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
    label?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur?: () => void;
    error?: string;
    required?: boolean;
    leftSection?: React.ReactNode;
    rightSection?: React.ReactNode;
    helperText?: string;
    className?: string;
    id?: string;
}

export const TextInput: React.FC<TextInputProps> = ({
    label,
    placeholder,
    value,
    onChange,
    onBlur,
    error,
    required,
    type = "text",
    leftSection,
    rightSection,
    helperText,
    disabled = false,
    className = "",
    id,
    ...rest
}) => {
    const inputId =
        id || (label ? `input-${label.toLowerCase().replace(/\s+/g, "-")}` : undefined);

    const describedBy = error
        ? `${inputId}-error`
        : helperText
            ? `${inputId}-helper`
            : undefined;

    return (
        <div className={className}>
            {label ? (
                <label
                    htmlFor={inputId}
                    className="mb-1 block text-[13px] font-medium text-[var(--text-strong)]"
                >
                    {label}
                    {required ? <span className="ml-1 text-[var(--accent-red)]">*</span> : null}
                </label>
            ) : null}

            <div className="relative">
                {leftSection ? (
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-[var(--text-faint)]">
                        {leftSection}
                    </div>
                ) : null}

                <input
                    id={inputId}
                    type={type}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    placeholder={placeholder}
                    disabled={disabled}
                    required={required}
                    aria-invalid={error ? "true" : "false"}
                    aria-describedby={describedBy}
                    className={[
                        "h-10 w-full rounded-lg border px-3 text-[13px] transition-all duration-200",
                        "bg-[var(--surface-card)] text-[var(--text-strong)] placeholder:text-[var(--text-faint)]",
                        "focus:outline-none focus:ring-2 focus:ring-4 focus:ring-[var(--brand-navy)]/10 focus:border-[var(--brand-navy)]",
                        disabled ? "opacity-60 cursor-not-allowed bg-[var(--surface-muted)]" : "",
                        leftSection ? "pl-10" : "",
                        rightSection ? "pr-10" : "",
                        error
                            ? "border-[var(--accent-red)] focus:border-[var(--accent-red)] focus:ring-[var(--accent-red)]/20"
                            : "border-[var(--border-strong)] hover:border-[var(--text-faint)]/60 shadow-[0_1px_1px_rgba(26, 23, 21,0.03)]",
                    ].join(" ")}
                    {...rest}
                />

                {rightSection ? (
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-[var(--text-faint)]">
                        {rightSection}
                    </div>
                ) : null}
            </div>

            {error ? (
                <p id={`${inputId}-error`} className="mt-1 text-xs text-[var(--accent-red)]" role="alert">
                    {error}
                </p>
            ) : helperText ? (
                <p id={`${inputId}-helper`} className="mt-1 text-xs text-[var(--text-muted)]">
                    {helperText}
                </p>
            ) : null}
        </div>
    );
};

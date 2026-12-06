"use client";

import React, { forwardRef, useId } from "react";
import { ChevronDown } from "lucide-react";

/* Flat form fields for the public site. forwardRef so they work with
 * react-hook-form's `register` as well as controlled usage. */

const control =
    "w-full rounded-xl border bg-white px-4 text-[15px] text-ink placeholder:text-faint transition-colors focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:bg-canvas";

const tone = (error?: string) =>
    error
        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
        : "border-line hover:border-charcoal-200 focus:border-charcoal-500 focus:ring-charcoal-100";

type FieldShellProps = {
    id: string;
    label?: string;
    required?: boolean;
    error?: string;
    hint?: string;
    children: React.ReactNode;
    className?: string;
};

function FieldShell({ id, label, required, error, hint, children, className = "" }: FieldShellProps) {
    return (
        <div className={className}>
            {label && (
                <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
                    {label}
                    {required && <span className="ml-0.5 text-ember-600">*</span>}
                </label>
            )}
            {children}
            {error ? (
                <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-600">
                    {error}
                </p>
            ) : hint ? (
                <p id={`${id}-hint`} className="mt-1.5 text-sm text-mute">
                    {hint}
                </p>
            ) : null}
        </div>
    );
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
    error?: string;
    hint?: string;
    icon?: React.ReactNode;
    wrapperClassName?: string;
};

export const Field = forwardRef<HTMLInputElement, InputProps>(function Field(
    { label, error, hint, icon, required, id, wrapperClassName, className = "", ...rest },
    ref
) {
    const autoId = useId();
    const fieldId = id || autoId;
    return (
        <FieldShell id={fieldId} label={label} required={required} error={error} hint={hint} className={wrapperClassName}>
            <div className="relative">
                {icon && (
                    <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-faint">
                        {icon}
                    </span>
                )}
                <input
                    ref={ref}
                    id={fieldId}
                    required={required}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined}
                    className={`${control} ${tone(error)} h-12 ${icon ? "pl-11" : ""} ${className}`}
                    {...rest}
                />
            </div>
        </FieldShell>
    );
});

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    label?: string;
    error?: string;
    hint?: string;
    wrapperClassName?: string;
};

export const TextArea = forwardRef<HTMLTextAreaElement, TextareaProps>(function TextArea(
    { label, error, hint, required, id, rows = 5, wrapperClassName, className = "", ...rest },
    ref
) {
    const autoId = useId();
    const fieldId = id || autoId;
    return (
        <FieldShell id={fieldId} label={label} required={required} error={error} hint={hint} className={wrapperClassName}>
            <textarea
                ref={ref}
                id={fieldId}
                rows={rows}
                required={required}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined}
                className={`${control} ${tone(error)} resize-y py-3 leading-relaxed ${className}`}
                {...rest}
            />
        </FieldShell>
    );
});

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
    label?: string;
    error?: string;
    hint?: string;
    options: { value: string; label: string }[];
    placeholder?: string;
    wrapperClassName?: string;
};

export const SelectField = forwardRef<HTMLSelectElement, SelectProps>(function SelectField(
    { label, error, hint, required, id, options, placeholder, wrapperClassName, className = "", ...rest },
    ref
) {
    const autoId = useId();
    const fieldId = id || autoId;
    return (
        <FieldShell id={fieldId} label={label} required={required} error={error} hint={hint} className={wrapperClassName}>
            <div className="relative">
                <select
                    ref={ref}
                    id={fieldId}
                    required={required}
                    aria-invalid={error ? true : undefined}
                    className={`${control} ${tone(error)} h-12 appearance-none pr-11 ${className}`}
                    {...rest}
                >
                    {placeholder && (
                        <option value="" disabled>
                            {placeholder}
                        </option>
                    )}
                    {options.map((o) => (
                        <option key={o.value} value={o.value}>
                            {o.label}
                        </option>
                    ))}
                </select>
                <ChevronDown
                    className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-faint"
                    aria-hidden
                />
            </div>
        </FieldShell>
    );
});

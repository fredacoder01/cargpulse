import React from "react";

interface NumberInputProps {
    label?: string;
    placeholder?: string;
    value?: number | string | undefined;
    onChange?: (value: number | string) => void;
    error?: string;
    required?: boolean;
    min?: number;
    max?: number;
    step?: number;
    thousandSeparator?: boolean;
    className?: string;
}

export const NumberInput: React.FC<NumberInputProps> = ({
    label,
    placeholder,
    value,
    onChange,
    error,
    required,
    min,
    max,
    step,
    className = "",
}) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;
        if (inputValue === "") {
            onChange?.("");
            return;
        }
        const numValue = Number(inputValue);
        if (!isNaN(numValue)) {
            if (min !== undefined && numValue < min) return;
            if (max !== undefined && numValue > max) return;
            onChange?.(numValue);
        }
    };

    return (
        <div className={className}>
            {label && (
                <label className="block text-[13px] font-medium mb-1 text-[var(--text-strong)]">
                    {label}
                    {required && <span className="text-[var(--accent-red)] ml-1">*</span>}
                </label>
            )}
            <input
                type="number"
                value={value === undefined || value === "" ? "" : value}
                onChange={handleChange}
                placeholder={placeholder}
                min={min}
                max={max}
                step={step}
                className={`h-10 w-full rounded-lg border bg-[var(--surface-card)] px-3 text-[13px] text-[var(--text-strong)] placeholder:text-[var(--text-faint)] transition-colors focus:outline-none focus:ring-2 focus:ring-4 focus:ring-[var(--brand-navy)]/10 focus:border-[var(--brand-navy)] ${
                    error ? "border-[var(--accent-red)] focus:ring-[var(--accent-red)]/20 focus:border-[var(--accent-red)]" : "border-[var(--border-strong)] hover:border-[var(--text-faint)]/60 shadow-[0_1px_1px_rgba(26, 23, 21,0.03)]"
                }`}
            />
            {error && <span className="text-[var(--accent-red)] text-xs mt-1 block">{error}</span>}
        </div>
    );
};

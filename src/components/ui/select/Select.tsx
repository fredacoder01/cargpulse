"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { FaChevronDown } from "react-icons/fa";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label?: string;
  data: SelectOption[] | string[];
  value?: string;
  onChange?: (value: string | null) => void;
  placeholder?: string;
  clearable?: boolean;
  searchable?: boolean;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  maw?: string | number;
  id?: string;
}

export const Select: React.FC<SelectProps> = ({
  label,
  data,
  value,
  onChange,
  placeholder = "Select...",
  clearable = false,
  searchable = false,
  error,
  helperText,
  disabled = false,
  required,
  className = "",
  maw,
  id,
}) => {
  const autoId = useId();
  const selectId = id || (label ? `select-${label.toLowerCase().replace(/\s+/g, "-")}` : `select-${autoId}`);
  const listboxId = `${selectId}-listbox`;

  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const options: SelectOption[] = useMemo(
    () =>
      data.map((item) =>
        typeof item === "string" ? { value: item, label: item } : item
      ),
    [data]
  );

  const filteredOptions = useMemo(() => {
    if (!searchable) return options;
    const q = searchTerm.trim().toLowerCase();
    if (!q) return options;
    return options.filter((opt) => opt.label.toLowerCase().includes(q));
  }, [options, searchTerm, searchable]);

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value),
    [options, value]
  );

  useEffect(() => {
    const onDoc = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm("");
        setActiveIndex(-1);
      }
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  useEffect(() => {
    if (isOpen && searchable) {
      setTimeout(() => searchRef.current?.focus(), 0);
    }
  }, [isOpen, searchable]);

  const commit = (val: string | null) => {
    onChange?.(val);
    setIsOpen(false);
    setSearchTerm("");
    setActiveIndex(-1);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsOpen((v) => !v);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIsOpen(true);
      setActiveIndex((i) => Math.min(i + 1, filteredOptions.length - 1));
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setIsOpen(true);
      setActiveIndex((i) => Math.max(i - 1, 0));
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      setIsOpen(false);
      setSearchTerm("");
      setActiveIndex(-1);
    }
  };

  return (
    <div
      className={`relative ${className}`}
      style={maw ? { maxWidth: typeof maw === "number" ? `${maw}px` : maw } : undefined}
      ref={dropdownRef}
    >
      {label ? (
        <label className="mb-1 block text-[13px] font-medium text-[var(--text-strong)]">
          {label}
          {required ? <span className="ml-1 text-[var(--accent-red)]">*</span> : null}
        </label>
      ) : null}

      <button
        type="button"
        onClick={() => !disabled && setIsOpen((v) => !v)}
        onKeyDown={onKeyDown}
        disabled={disabled}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        className={[
          "flex h-10 w-full items-center justify-between rounded-lg border px-3 text-left text-[13px] transition-all duration-200",
          "bg-[var(--surface-card)] text-[var(--text-strong)]",
          "focus:outline-none focus:ring-2 focus:ring-4 focus:ring-[var(--brand-navy)]/10 focus:border-[var(--brand-navy)]",
          disabled ? "opacity-60 cursor-not-allowed bg-[var(--surface-muted)]" : "cursor-pointer",
          error
            ? "border-[var(--accent-red)] focus:border-[var(--accent-red)] focus:ring-[var(--accent-red)]/20"
            : "border-[var(--border-strong)] hover:border-[var(--text-faint)]/60 shadow-[0_1px_1px_rgba(26, 23, 21,0.03)]",
        ].join(" ")}
      >
        <span className={selectedOption ? "" : "text-[var(--text-faint)]"}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        <FaChevronDown
          className={`text-[var(--text-faint)] transition-transform ${isOpen ? "rotate-180" : ""}`}
          size={12}
        />
      </button>

      {isOpen ? (
        <div
          id={listboxId}
          role="listbox"
          className="absolute z-[9999] mt-1.5 w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[0_12px_32px_-12px_rgba(26, 23, 21,0.25)]"
        >
          {searchable ? (
            <div className="border-b border-[var(--border-subtle)] p-2">
              <input
                ref={searchRef}
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Search..."
                className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--surface-card)] px-2.5 py-1.5 text-[13px] text-[var(--text-strong)] outline-none placeholder:text-[var(--text-faint)] focus:ring-2 focus:ring-4 focus:ring-[var(--brand-navy)]/10"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          ) : null}

          <div className="max-h-64 overflow-y-auto custom-scrollbar">
            {clearable ? (
              <button
                type="button"
                onClick={() => commit(null)}
                className="w-full px-3 py-2 text-left text-[13px] text-[var(--text-muted)] hover:bg-[var(--surface-muted)]"
              >
                Clear
              </button>
            ) : null}

            {filteredOptions.length === 0 ? (
              <div className="px-3 py-2.5 text-center text-[13px] text-[var(--text-muted)]">
                No options found
              </div>
            ) : (
              filteredOptions.map((opt, idx) => {
                const isSelected = value === opt.value;
                const isActive = idx === activeIndex;

                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => commit(opt.value)}
                    className={[
                      "w-full px-3 py-2 text-left text-[13px] transition-colors",
                      isSelected
                        ? "bg-[var(--brand-navy-50)] text-[var(--brand-navy)] font-semibold"
                        : "text-[var(--text-strong)] hover:bg-[var(--surface-muted)]",
                      isActive && !isSelected ? "bg-[var(--surface-muted)]" : "",
                    ].join(" ")}
                  >
                    {opt.label}
                  </button>
                );
              })
            )}
          </div>
        </div>
      ) : null}

      {error ? (
        <p className="mt-1 text-xs text-[var(--accent-red)]" role="alert">
          {error}
        </p>
      ) : helperText ? (
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
};

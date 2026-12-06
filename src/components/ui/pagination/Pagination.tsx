"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
    total: number;
    value: number;
    onChange: (page: number) => void;
    color?: string;
    className?: string;
}

export const Pagination: React.FC<PaginationProps> = ({
    total,
    value,
    onChange,
    color: colorProp = "var(--brand-navy)",
    className = "",
}) => {
    const color = /^(brandOrange|brandPurple)$/.test(colorProp) ? "var(--brand-navy)" : colorProp;
    const getPageNumbers = () => {
        const pages: (number | string)[] = [];
        const maxVisible = 5;

        if (total <= maxVisible) {
            for (let i = 1; i <= total; i++) {
                pages.push(i);
            }
        } else {
            if (value <= 3) {
                for (let i = 1; i <= 4; i++) {
                    pages.push(i);
                }
                pages.push("...");
                pages.push(total);
            } else if (value >= total - 2) {
                pages.push(1);
                pages.push("...");
                for (let i = total - 3; i <= total; i++) {
                    pages.push(i);
                }
            } else {
                pages.push(1);
                pages.push("...");
                for (let i = value - 1; i <= value + 1; i++) {
                    pages.push(i);
                }
                pages.push("...");
                pages.push(total);
            }
        }

        return pages;
    };

    return (
        <div className={`flex items-center gap-1 ${className}`}>
            <button
                onClick={() => onChange(Math.max(1, value - 1))}
                disabled={value === 1}
                className="grid h-8 w-8 place-items-center rounded-lg text-[var(--text-muted)] bg-[var(--surface-card)] border border-[var(--border-subtle)] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--surface-muted)] transition-colors"
                aria-label="Previous page"
            >
                <ChevronLeft className="h-4 w-4" />
            </button>

            {getPageNumbers().map((page, index) => {
                if (page === "...") {
                    return (
                        <span
                            key={`ellipsis-${index}`}
                            className="px-2 py-1 text-[13px] text-[var(--text-faint)]"
                        >
                            ...
                        </span>
                    );
                }

                const pageNum = page as number;
                const isActive = pageNum === value;

                return (
                    <button
                        key={pageNum}
                        onClick={() => onChange(pageNum)}
                        className={`grid h-8 min-w-8 place-items-center rounded-lg px-2 text-[13px] font-medium transition-colors ${
                            isActive
                                ? "text-white"
                                : "text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-strong)]"
                        }`}
                        style={
                            isActive
                                ? {
                                      backgroundColor: color,
                                  }
                                : undefined
                        }
                    >
                        {pageNum}
                    </button>
                );
            })}

            <button
                onClick={() => onChange(Math.min(total, value + 1))}
                disabled={value === total}
                className="grid h-8 w-8 place-items-center rounded-lg text-[var(--text-muted)] bg-[var(--surface-card)] border border-[var(--border-subtle)] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--surface-muted)] transition-colors"
                aria-label="Next page"
            >
                <ChevronRight className="h-4 w-4" />
            </button>
        </div>
    );
};




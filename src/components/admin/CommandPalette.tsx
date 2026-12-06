"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CornerDownLeft, ExternalLink, Globe, PackageSearch, Search } from "lucide-react";
import { ADMIN_NAV_ITEMS } from "./nav";

type Command = {
    id: string;
    label: string;
    group: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
    hint?: string;
    keywords?: string;
    run: () => void;
};

/** Looks like a tracking number, e.g. TRK-1774869250184-I2575M */
const looksLikeTrackingId = (q: string) => /^[A-Z]{2,5}[-_][A-Z0-9_-]{4,}$/i.test(q.trim());

export default function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
    const router = useRouter();
    const [query, setQuery] = useState("");
    const [index, setIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
        if (!open) return;
        setQuery("");
        setIndex(0);
        const t = window.setTimeout(() => inputRef.current?.focus(), 10);
        return () => window.clearTimeout(t);
    }, [open]);

    const commands = useMemo<Command[]>(() => {
        const q = query.trim();
        const list: Command[] = [];

        if (q && looksLikeTrackingId(q)) {
            list.push({
                id: "track",
                label: `Track shipment ${q.toUpperCase()}`,
                group: "Actions",
                icon: PackageSearch,
                hint: "Opens public tracking",
                run: () => window.open(`/tracking?trackingId=${encodeURIComponent(q)}`, "_blank", "noopener"),
            });
        }

        list.push(
            ...ADMIN_NAV_ITEMS.map((item) => ({
                id: item.href,
                label: item.label,
                group: "Go to",
                icon: item.icon,
                hint: item.section,
                keywords: item.keywords,
                run: () => router.push(item.href),
            })),
            {
                id: "site",
                label: "Open public website",
                group: "Actions",
                icon: Globe,
                keywords: "home marketing site",
                run: () => window.open("/", "_blank", "noopener"),
            },
            {
                id: "tracking",
                label: "Open public tracking page",
                group: "Actions",
                icon: ExternalLink,
                keywords: "track shipment customer",
                run: () => window.open("/tracking", "_blank", "noopener"),
            }
        );

        if (!q) return list;
        const lq = q.toLowerCase();
        return list.filter(
            (c) =>
                c.id === "track" ||
                c.label.toLowerCase().includes(lq) ||
                (c.keywords ?? "").toLowerCase().includes(lq) ||
                (c.hint ?? "").toLowerCase().includes(lq)
        );
    }, [query, router]);

    useEffect(() => setIndex(0), [query]);

    // Keep the highlighted row in view.
    useEffect(() => {
        listRef.current?.querySelector<HTMLElement>(`[data-index="${index}"]`)?.scrollIntoView({ block: "nearest" });
    }, [index]);

    if (!open) return null;

    const runAt = (i: number) => {
        const cmd = commands[i];
        if (!cmd) return;
        onClose();
        cmd.run();
    };

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setIndex((i) => Math.min(i + 1, commands.length - 1));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setIndex((i) => Math.max(i - 1, 0));
        } else if (e.key === "Enter") {
            e.preventDefault();
            runAt(index);
        } else if (e.key === "Escape") {
            e.preventDefault();
            onClose();
        }
    };

    let lastGroup = "";

    return (
        <div
            className="fixed inset-0 z-[200] flex items-start justify-center bg-[rgba(26, 23, 21,0.35)] px-4 pt-[12vh] backdrop-blur-[2px]"
            onMouseDown={(e) => e.target === e.currentTarget && onClose()}
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
        >
            <div
                className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white shadow-[0_24px_64px_-16px_rgba(26, 23, 21,0.3)]"
                onKeyDown={onKeyDown}
            >
                <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4">
                    <Search className="h-4 w-4 shrink-0 text-[var(--text-faint)]" aria-hidden />
                    <input
                        ref={inputRef}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search pages, or paste a tracking number…"
                        className="h-14 w-full bg-transparent text-[15px] text-[var(--text-strong)] outline-none placeholder:text-[var(--text-faint)]"
                        role="combobox"
                        aria-expanded="true"
                        aria-controls="command-list"
                        aria-activedescendant={commands[index] ? `cmd-${commands[index].id}` : undefined}
                    />
                    <kbd className="hidden rounded-md border border-[var(--border-subtle)] px-1.5 py-0.5 text-[11px] text-[var(--text-faint)] sm:block">
                        Esc
                    </kbd>
                </div>

                <ul id="command-list" ref={listRef} role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
                    {commands.length === 0 && (
                        <li className="px-3 py-10 text-center text-sm text-[var(--text-muted)]">No results for “{query}”</li>
                    )}
                    {commands.map((cmd, i) => {
                        const showGroup = cmd.group !== lastGroup;
                        lastGroup = cmd.group;
                        const Icon = cmd.icon;
                        const active = i === index;
                        return (
                            <React.Fragment key={cmd.id}>
                                {showGroup && (
                                    <li role="presentation" className="px-3 pb-1.5 pt-3 text-[11px] font-medium text-[var(--text-faint)] first:pt-1">
                                        {cmd.group}
                                    </li>
                                )}
                                <li
                                    id={`cmd-${cmd.id}`}
                                    data-index={i}
                                    role="option"
                                    aria-selected={active}
                                    onMouseMove={() => setIndex(i)}
                                    onClick={() => runAt(i)}
                                    className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                                        active ? "bg-[var(--surface-muted)] text-[var(--text-strong)]" : "text-[var(--text-muted)]"
                                    }`}
                                >
                                    <Icon className={`h-4 w-4 shrink-0 ${active ? "text-[var(--brand-navy)]" : ""}`} strokeWidth={1.75} />
                                    <span className="flex-1 truncate text-[var(--text-strong)]">{cmd.label}</span>
                                    {cmd.hint && <span className="text-xs text-[var(--text-faint)]">{cmd.hint}</span>}
                                    {active ? (
                                        <CornerDownLeft className="h-3.5 w-3.5 text-[var(--text-faint)]" aria-hidden />
                                    ) : (
                                        <ArrowRight className="h-3.5 w-3.5 opacity-0" aria-hidden />
                                    )}
                                </li>
                            </React.Fragment>
                        );
                    })}
                </ul>

                <div className="flex items-center gap-4 border-t border-[var(--border-subtle)] px-4 py-2.5 text-[11px] text-[var(--text-faint)]">
                    <span><kbd className="font-sans">↑↓</kbd> navigate</span>
                    <span><kbd className="font-sans">↵</kbd> open</span>
                    <span className="ml-auto"><kbd className="font-sans">Ctrl</kbd> + <kbd className="font-sans">K</kbd> to toggle</span>
                </div>
            </div>
        </div>
    );
}

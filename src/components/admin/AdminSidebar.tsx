"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, PanelLeftClose, PanelLeftOpen, Search, X } from "lucide-react";
import Logo from "../common/Logo";
import { ADMIN_NAV, findActiveNav } from "./nav";

type Props = {
    mobileOpen: boolean;
    onMobileClose: () => void;
    collapsed: boolean;
    onToggleCollapse: () => void;
    onOpenSearch: () => void;
};

export default function AdminSidebar({ mobileOpen, onMobileClose, collapsed, onToggleCollapse, onOpenSearch }: Props) {
    const pathname = usePathname();
    const active = findActiveNav(pathname);
    // The rail is only ever collapsed on desktop; the mobile drawer always shows labels.
    const rail = collapsed && !mobileOpen;

    return (
        <>
            {mobileOpen && (
                <button
                    type="button"
                    aria-label="Close navigation"
                    className="fixed inset-0 z-40 bg-[rgba(26, 23, 21,0.35)] md:hidden"
                    onClick={onMobileClose}
                />
            )}

            <aside
                aria-label="Admin navigation"
                className={[
                    "fixed inset-y-0 left-0 z-50 flex flex-col bg-[var(--surface-page)] transition-[transform,width] duration-200 ease-out",
                    rail ? "md:w-[68px]" : "md:w-60",
                    "w-72 border-r border-[var(--border-subtle)] md:border-r-0",
                    mobileOpen ? "translate-x-0 shadow-xl md:shadow-none" : "-translate-x-full md:translate-x-0",
                ].join(" ")}
            >
                {/* Brand */}
                <div className={`flex h-14 items-center ${rail ? "justify-center px-2" : "justify-between pl-4 pr-2"}`}>
                    <Link href="/admin-dashboard" aria-label="Admin overview" className="flex items-center">
                        {rail ? (
                            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--brand-navy)] text-sm font-semibold text-white">
                                C
                            </span>
                        ) : (
                            <Logo tone="onLight" asLink={false} className="h-9" />
                        )}
                    </Link>
                    {!rail && (
                        <>
                            <button
                                type="button"
                                onClick={onToggleCollapse}
                                aria-label="Collapse sidebar"
                                className="hidden h-8 w-8 place-items-center rounded-lg text-[var(--text-faint)] hover:bg-black/5 hover:text-[var(--text-strong)] md:grid"
                            >
                                <PanelLeftClose className="h-4 w-4" />
                            </button>
                            <button
                                type="button"
                                onClick={onMobileClose}
                                aria-label="Close navigation"
                                className="grid h-8 w-8 place-items-center rounded-lg text-[var(--text-faint)] hover:bg-black/5 md:hidden"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </>
                    )}
                </div>

                {/* Search trigger */}
                <div className={rail ? "px-3" : "px-3"}>
                    <button
                        type="button"
                        onClick={onOpenSearch}
                        title={rail ? "Search (Ctrl K)" : undefined}
                        className={`flex h-9 w-full items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-white text-[13px] text-[var(--text-faint)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-muted)] ${
                            rail ? "justify-center" : "px-2.5"
                        }`}
                    >
                        <Search className="h-4 w-4 shrink-0" aria-hidden />
                        {!rail && (
                            <>
                                <span className="flex-1 text-left">Search…</span>
                                <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--surface-page)] px-1.5 text-[10px] font-medium">
                                    Ctrl K
                                </kbd>
                            </>
                        )}
                    </button>
                </div>

                {/* Navigation */}
                <nav className="custom-scrollbar mt-4 flex-1 overflow-y-auto px-3 pb-4">
                    {ADMIN_NAV.map((section, si) => (
                        <div key={si} className={si > 0 ? "mt-6" : ""}>
                            {section.title &&
                                (rail ? (
                                    <div className="mx-auto mb-2 h-px w-6 bg-[var(--border-strong)]" aria-hidden />
                                ) : (
                                    <p className="mb-1.5 px-2.5 text-[11px] font-medium text-[var(--text-faint)]">{section.title}</p>
                                ))}
                            <ul className="space-y-0.5">
                                {section.items.map((item) => {
                                    const isActive = active?.href === item.href;
                                    const Icon = item.icon;
                                    return (
                                        <li key={item.href}>
                                            <Link
                                                href={item.href}
                                                onClick={onMobileClose}
                                                title={rail ? item.label : undefined}
                                                aria-current={isActive ? "page" : undefined}
                                                className={[
                                                    "group flex h-9 items-center rounded-lg text-[13px] transition-colors",
                                                    rail ? "justify-center" : "gap-2.5 px-2.5",
                                                    isActive
                                                        ? "bg-white font-medium text-[var(--text-strong)] shadow-[0_1px_2px_rgba(26, 23, 21,0.06)] ring-1 ring-[var(--border-subtle)]"
                                                        : "text-[var(--text-muted)] hover:bg-black/[0.04] hover:text-[var(--text-strong)]",
                                                ].join(" ")}
                                            >
                                                <Icon
                                                    className={`h-[18px] w-[18px] shrink-0 ${
                                                        isActive ? "text-[var(--brand-navy)]" : "text-[var(--text-faint)] group-hover:text-[var(--text-muted)]"
                                                    }`}
                                                    strokeWidth={1.75}
                                                    aria-hidden
                                                />
                                                {!rail && <span className="truncate">{item.label}</span>}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </nav>

                {/* Footer */}
                <div className="space-y-1 border-t border-[var(--border-subtle)] px-3 py-3">
                    <a
                        href="/"
                        target="_blank"
                        rel="noopener noreferrer"
                        title={rail ? "View website" : undefined}
                        className={`flex h-9 items-center rounded-lg text-[13px] text-[var(--text-muted)] hover:bg-black/[0.04] hover:text-[var(--text-strong)] ${
                            rail ? "justify-center" : "gap-2.5 px-2.5"
                        }`}
                    >
                        <ExternalLink className="h-[18px] w-[18px] shrink-0 text-[var(--text-faint)]" strokeWidth={1.75} aria-hidden />
                        {!rail && "View website"}
                    </a>
                    {rail && (
                        <button
                            type="button"
                            onClick={onToggleCollapse}
                            aria-label="Expand sidebar"
                            className="hidden h-9 w-full place-items-center rounded-lg text-[var(--text-faint)] hover:bg-black/[0.04] hover:text-[var(--text-strong)] md:grid"
                        >
                            <PanelLeftOpen className="h-[18px] w-[18px]" strokeWidth={1.75} />
                        </button>
                    )}
                </div>
            </aside>
        </>
    );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu, Search } from "lucide-react";
import ProfileDropdown from "../user-dashboard/ProfileDropdown";
import { findActiveNav } from "./nav";

export default function AdminTopbar({ onMenuClick, onOpenSearch }: { onMenuClick: () => void; onOpenSearch: () => void }) {
    const pathname = usePathname();
    const active = findActiveNav(pathname);

    return (
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-[var(--border-subtle)] bg-white/85 px-4 backdrop-blur-md md:rounded-t-xl lg:px-6">
            <button
                type="button"
                onClick={onMenuClick}
                aria-label="Open navigation"
                className="-ml-1 grid h-9 w-9 place-items-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--surface-muted)] md:hidden"
            >
                <Menu className="h-5 w-5" />
            </button>

            <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
                <ol className="flex items-center gap-1.5 text-[13px]">
                    <li className="hidden sm:block">
                        <Link href="/admin-dashboard" className="text-[var(--text-faint)] hover:text-[var(--text-strong)]">
                            Admin
                        </Link>
                    </li>
                    {active?.section && (
                        <li className="hidden items-center gap-1.5 text-[var(--text-faint)] sm:flex">
                            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                            {active.section}
                        </li>
                    )}
                    {active && (
                        <li className="flex min-w-0 items-center gap-1.5">
                            <ChevronRight className="hidden h-3.5 w-3.5 text-[var(--text-faint)] sm:block" aria-hidden />
                            <span className="truncate font-medium text-[var(--text-strong)]" aria-current="page">
                                {active.label}
                            </span>
                        </li>
                    )}
                </ol>
            </nav>

            <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search"
                className="grid h-9 w-9 place-items-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-strong)] md:hidden"
            >
                <Search className="h-[18px] w-[18px]" />
            </button>
            <ProfileDropdown />
        </header>
    );
}

"use client";

import React, { useEffect, useState } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminTopbar from "@/components/admin/AdminTopbar";
import CommandPalette from "@/components/admin/CommandPalette";

const COLLAPSE_KEY = "admin.sidebarCollapsed";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    const [paletteOpen, setPaletteOpen] = useState(false);

    // Remember the collapsed rail between visits.
    useEffect(() => {
        try {
            setCollapsed(localStorage.getItem(COLLAPSE_KEY) === "1");
        } catch {
            /* storage unavailable */
        }
    }, []);
    const toggleCollapse = () =>
        setCollapsed((v) => {
            try {
                localStorage.setItem(COLLAPSE_KEY, v ? "0" : "1");
            } catch {
                /* storage unavailable */
            }
            return !v;
        });

    // Ctrl/⌘ + K opens the command palette from anywhere in the admin.
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setPaletteOpen((o) => !o);
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    return (
        <div className="admin-theme min-h-screen bg-[var(--surface-page)] text-[var(--text-strong)]">
            <AdminSidebar
                mobileOpen={mobileOpen}
                onMobileClose={() => setMobileOpen(false)}
                collapsed={collapsed}
                onToggleCollapse={toggleCollapse}
                onOpenSearch={() => setPaletteOpen(true)}
            />

            {/* Inset content panel */}
            <div
                className={`transition-[padding] duration-200 ease-out md:py-2 md:pr-2 ${collapsed ? "md:pl-[68px]" : "md:pl-60"}`}
            >
                <div className="flex min-h-screen flex-col bg-white md:min-h-[calc(100vh-1rem)] md:rounded-xl md:border md:border-[var(--border-subtle)] md:shadow-[0_1px_2px_rgba(26, 23, 21,0.04)]">
                    <AdminTopbar onMenuClick={() => setMobileOpen(true)} onOpenSearch={() => setPaletteOpen(true)} />
                    <main className="flex-1">{children}</main>
                </div>
            </div>

            <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
        </div>
    );
}

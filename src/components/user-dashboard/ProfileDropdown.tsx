"use client";

import { api } from "@/api/axios";
import { UserContext } from "@/contexts/UserContext";
import { Menu } from "@mantine/core";
import { useRouter } from "next/navigation";
import React, { useContext, useEffect, useState } from "react";
import { ChevronDown, ExternalLink, LogOut } from "lucide-react";
import ConfirmationModal from "../features/ConfirmationModal";
import { IAdmin } from "@/lib/models/admin.model";

const initialsFor = (email?: string) => {
    if (!email) return "A";
    const name = email.split("@")[0].replace(/[^a-zA-Z]+/g, " ").trim();
    const parts = name.split(" ").filter(Boolean);
    return ((parts[0]?.[0] ?? "A") + (parts[1]?.[0] ?? "")).toUpperCase();
};

const ProfileDropdown: React.FC = () => {
    const router = useRouter();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [userProfile, setUserProfile] = useState<IAdmin | null>(null);
    const { logout } = useContext(UserContext);

    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const response = await api.get("/users/userDetails");
                setUserProfile(response?.data?.user);
            } catch (error) {
                console.error("Error fetching user profile", error);
            }
        };
        fetchUserProfile();
    }, []);

    const handleConfirmLogout = async () => {
        setLoading(true);
        logout();
        router.push("/");
        setIsModalOpen(false);
        setLoading(false);
    };

    const email = userProfile?.email;

    return (
        <Menu position="bottom-end" shadow="md" radius="md" width={240}>
            <Menu.Target>
                <button
                    type="button"
                    aria-label="Account menu"
                    className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 transition-colors hover:bg-[var(--surface-muted)]"
                >
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--brand-navy)] text-[11px] font-semibold text-white">
                        {initialsFor(email)}
                    </span>
                    <span className="hidden max-w-[180px] truncate text-[13px] text-[var(--text-strong)] lg:block">
                        {email ?? "Admin"}
                    </span>
                    <ChevronDown className="h-3.5 w-3.5 text-[var(--text-faint)]" aria-hidden />
                </button>
            </Menu.Target>

            <Menu.Dropdown>
                <Menu.Label>
                    <span className="block text-[11px]">Signed in as</span>
                    <span className="block truncate text-[13px] font-medium text-[var(--text-strong)]">{email ?? "…"}</span>
                </Menu.Label>
                <Menu.Divider />
                <Menu.Item
                    leftSection={<ExternalLink className="h-4 w-4" />}
                    component="a"
                    href="/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    View website
                </Menu.Item>
                <Menu.Item color="red" leftSection={<LogOut className="h-4 w-4" />} onClick={() => setIsModalOpen(true)}>
                    Sign out
                </Menu.Item>
            </Menu.Dropdown>

            <ConfirmationModal
                opened={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={handleConfirmLogout}
                title="Sign out?"
                confirmLabel="Sign out"
                message="You'll need to sign in again to access the admin dashboard."
                loading={loading}
            />
        </Menu>
    );
};

export default ProfileDropdown;

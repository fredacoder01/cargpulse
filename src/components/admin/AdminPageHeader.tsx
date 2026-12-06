"use client";

import React from "react";
import { Button } from "@/components/ui/button/Button";
import { TextInput } from "@/components/ui/input/TextInput";
import { LuSearch } from "react-icons/lu";

export interface BreadcrumbItem {
    label: string;
    href?: string;
}

export interface AdminPageHeaderProps {
    title: string;
    description?: string;
    primaryAction?: {
        label: string;
        onClick: () => void;
        icon?: React.ReactNode;
        loading?: boolean;
    };
    secondaryActions?: Array<{
        label: string;
        onClick: () => void;
        icon?: React.ReactNode;
        variant?: "light" | "outline" | "subtle";
        loading?: boolean;
    }>;
    breadcrumbs?: BreadcrumbItem[];
    searchProps?: {
        value: string;
        onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
        placeholder?: string;
    };
}

export const AdminPageHeader: React.FC<AdminPageHeaderProps> = ({
    title,
    description,
    primaryAction,
    secondaryActions,
    breadcrumbs,
    searchProps,
}) => {
    // Breadcrumbs are rendered by the admin top bar; the prop is kept for compatibility.
    void breadcrumbs;
    return (
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
                <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.02em] text-[var(--text-strong)]">
                    {title}
                </h1>
                {description && (
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">{description}</p>
                )}
            </div>

            <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
                {searchProps && (
                    <div className="sm:w-72">
                        <TextInput
                            value={searchProps.value}
                            onChange={searchProps.onChange}
                            placeholder={searchProps.placeholder || "Search..."}
                            leftSection={<LuSearch size={16} />}
                            className="w-full"
                        />
                    </div>
                )}
                {secondaryActions?.map((action, index) => (
                    <Button
                        key={index}
                        variant={action.variant || "outline"}
                        color={action.variant ? undefined : "#615b56"}
                        onClick={action.onClick}
                        leftSection={action.icon}
                        loading={action.loading}
                        size="sm"
                        className={action.variant ? "" : "!border-[var(--border-subtle)] !text-[var(--text-strong)]"}
                    >
                        {action.label}
                    </Button>
                ))}
                {primaryAction && (
                    <Button
                        onClick={primaryAction.onClick}
                        leftSection={primaryAction.icon}
                        loading={primaryAction.loading}
                        color="brandOrange"
                        size="sm"
                    >
                        {primaryAction.label}
                    </Button>
                )}
            </div>
        </div>
    );
};


"use client";

import React from "react";

interface CardProps {
    children: React.ReactNode;
    className?: string;
    padding?: "sm" | "md" | "lg";
    radius?: "sm" | "md" | "lg" | "xl";
    withBorder?: boolean;
}

const paddingClasses = {
    sm: "p-3",
    md: "p-4",
    lg: "p-6",
};

const radiusClasses = {
    sm: "rounded-md",
    md: "rounded-lg",
    lg: "rounded-xl",
    xl: "rounded-2xl",
};

export const Card: React.FC<CardProps> = ({
    children,
    className = "",
    padding = "md",
    radius = "lg",
    withBorder = true,
}) => {
    return (
        <div
            className={`bg-[var(--surface-card)] ${paddingClasses[padding]} ${radiusClasses[radius]} ${
                withBorder ? "border border-[var(--border-subtle)]" : ""
            } ${className}`}
        >
            {children}
        </div>
    );
};




"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import SlideFadeContainer from "../features/SlideFadeContainer";

/* ----------------------------------------------------------------------------
 * Public-site primitives. Every marketing page is built from these so spacing,
 * type scale and buttons stay consistent.
 * ------------------------------------------------------------------------- */

export function Container({
    children,
    className = "",
    size = "default",
}: {
    children: React.ReactNode;
    className?: string;
    size?: "default" | "narrow" | "wide";
}) {
    const max = size === "narrow" ? "max-w-3xl" : size === "wide" ? "max-w-[88rem]" : "max-w-7xl";
    return <div className={`mx-auto w-full ${max} px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
    children,
    className = "",
    id,
    tone = "white",
}: {
    children: React.ReactNode;
    className?: string;
    id?: string;
    tone?: "white" | "canvas" | "dark";
}) {
    const bg =
        tone === "dark" ? "bg-charcoal-950 text-white" : tone === "canvas" ? "bg-canvas" : "bg-white";
    return (
        <section id={id} className={`scroll-mt-24 py-20 sm:py-24 lg:py-28 ${bg} ${className}`}>
            {children}
        </section>
    );
}

export function Eyebrow({ children, onDark = false }: { children: React.ReactNode; onDark?: boolean }) {
    return (
        <p
            className={`inline-flex items-center gap-2 text-[13px] font-medium tracking-wide ${
                onDark ? "text-ember-300" : "text-charcoal-600"
            }`}
        >
            <span className={`h-1.5 w-1.5 rounded-full ${onDark ? "bg-ember-400" : "bg-ember-500"}`} aria-hidden />
            {children}
        </p>
    );
}

export function SectionHeading({
    eyebrow,
    title,
    description,
    align = "left",
    onDark = false,
    action,
    className = "",
}: {
    eyebrow?: string;
    title: React.ReactNode;
    description?: React.ReactNode;
    align?: "left" | "center";
    onDark?: boolean;
    action?: React.ReactNode;
    className?: string;
}) {
    const centered = align === "center";
    return (
        <div
            className={`mb-12 flex flex-col gap-6 sm:mb-16 ${
                action && !centered ? "lg:flex-row lg:items-end lg:justify-between" : ""
            } ${centered ? "items-center text-center" : ""} ${className}`}
        >
            <Reveal className={centered ? "max-w-2xl" : "max-w-2xl"}>
                {eyebrow && <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>}
                <h2
                    className={`mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.025em] sm:text-4xl lg:text-[2.75rem] ${
                        onDark ? "text-white" : "text-ink"
                    }`}
                >
                    {title}
                </h2>
                {description && (
                    <p className={`mt-5 text-base leading-relaxed sm:text-lg ${onDark ? "text-white/65" : "text-mute"}`}>
                        {description}
                    </p>
                )}
            </Reveal>
            {action && <Reveal delay={0.1} className="shrink-0">{action}</Reveal>}
        </div>
    );
}

/* --------------------------------- Buttons -------------------------------- */
type ButtonVariant = "primary" | "dark" | "secondary" | "ghost" | "onDark" | "onDarkGhost";
type ButtonSize = "sm" | "md" | "lg";

const variantClass: Record<ButtonVariant, string> = {
    primary: "bg-ember-500 text-ink hover:bg-ember-400",
    dark: "bg-charcoal-700 text-white hover:bg-charcoal-600",
    secondary: "bg-white text-ink ring-1 ring-inset ring-line hover:bg-canvas hover:ring-charcoal-200",
    ghost: "text-ink hover:bg-canvas",
    onDark: "bg-white text-charcoal-800 hover:bg-charcoal-50",
    onDarkGhost: "text-white ring-1 ring-inset ring-white/25 hover:bg-white/10",
};

const sizeClass: Record<ButtonSize, string> = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-5 text-sm",
    lg: "h-12 px-6 text-[15px]",
};

export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "md", extra = "") {
    return `inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${variantClass[variant]} ${sizeClass[size]} ${extra}`;
}

export function ButtonLink({
    href,
    children,
    variant = "primary",
    size = "md",
    className = "",
    ...rest
}: {
    href: string;
    children: React.ReactNode;
    variant?: ButtonVariant;
    size?: ButtonSize;
    className?: string;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
    return (
        <Link href={href} className={buttonClass(variant, size, className)} {...rest}>
            {children}
        </Link>
    );
}

/* --------------------------------- Motion --------------------------------- */
/** Subtle fade-up on scroll. Small distance keeps it calm and "flat". */
export function Reveal({
    children,
    delay = 0,
    className,
}: {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}) {
    return (
        <SlideFadeContainer direction="bottom" distance={16} duration={0.6} delay={delay} className={className}>
            {children}
        </SlideFadeContainer>
    );
}

/* -------------------------------- Page hero ------------------------------- */
export function PageHero({
    eyebrow,
    title,
    description,
    crumbs = [],
    actions,
    children,
}: {
    eyebrow?: string;
    title: React.ReactNode;
    description?: React.ReactNode;
    crumbs?: { label: string; href?: string }[];
    actions?: React.ReactNode;
    children?: React.ReactNode;
}) {
    return (
        <section className="relative overflow-hidden border-b border-line bg-canvas">
            <GridBackdrop />
            <Container className="relative py-16 sm:py-20 lg:py-24">
                {crumbs.length > 0 && (
                    <nav aria-label="Breadcrumb" className="mb-8">
                        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-mute">
                            <li>
                                <Link href="/" className="transition-colors hover:text-ink">
                                    Home
                                </Link>
                            </li>
                            {crumbs.map((c) => (
                                <li key={c.label} className="flex items-center gap-1.5">
                                    <ChevronRight className="h-3.5 w-3.5 text-faint" aria-hidden />
                                    {c.href ? (
                                        <Link href={c.href} className="transition-colors hover:text-ink">
                                            {c.label}
                                        </Link>
                                    ) : (
                                        <span className="text-ink" aria-current="page">
                                            {c.label}
                                        </span>
                                    )}
                                </li>
                            ))}
                        </ol>
                    </nav>
                )}
                <div className="max-w-3xl">
                    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
                    <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl">
                        {title}
                    </h1>
                    {description && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">{description}</p>}
                    {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
                </div>
                {children}
            </Container>
        </section>
    );
}

/** Faint engineering grid that fades out — texture without decoration. */
export function GridBackdrop({ onDark = false }: { onDark?: boolean }) {
    const line = onDark ? "rgba(255,255,255,0.06)" : "rgba(26, 23, 21,0.06)";
    return (
        <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
                backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
                backgroundSize: "56px 56px",
                maskImage: "radial-gradient(ellipse 80% 70% at 70% 0%, #000 30%, transparent 75%)",
                WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 70% 0%, #000 30%, transparent 75%)",
            }}
        />
    );
}

/* ---------------------------------- Cards --------------------------------- */
export const cardClass = "rounded-2xl border border-line bg-white";

export function IconTile({
    icon: Icon,
    tone = "light",
}: {
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
    tone?: "light" | "dark" | "accent";
}) {
    const cls =
        tone === "dark"
            ? "bg-white/10 text-ember-300"
            : tone === "accent"
                ? "bg-ember-50 text-ember-700"
                : "bg-charcoal-50 text-charcoal-700";
    return (
        <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${cls}`}>
            <Icon className="h-5 w-5" strokeWidth={1.75} />
        </span>
    );
}

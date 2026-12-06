"use client";

import React from "react";
import { Modal } from "@mantine/core";
import { X } from "lucide-react";

type AdminModalProps = {
    opened: boolean;
    onClose: () => void;
    title: React.ReactNode;
    description?: React.ReactNode;
    /** Small icon shown in a tile next to the title. */
    icon?: React.ReactNode;
    /** Right side of the header (e.g. a tracking ID chip). */
    meta?: React.ReactNode;
    /** Sticky action bar. */
    footer?: React.ReactNode;
    /** When set, header/body/footer are wrapped in a <form> so footer buttons can submit. */
    onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
    size?: number | string;
    zIndex?: number;
    bodyClassName?: string;
    children: React.ReactNode;
};

/**
 * Admin modal shell: fixed header, scrollable body, sticky footer.
 * Built on Mantine's Modal for focus trapping / portals.
 */
export function AdminModal({
    opened,
    onClose,
    title,
    description,
    icon,
    meta,
    footer,
    onSubmit,
    size = 720,
    zIndex = 3000,
    bodyClassName = "",
    children,
}: AdminModalProps) {

    const frameClass = "flex max-h-[min(calc(100dvh-4rem),88dvh)] flex-col";
    const content = (
        <>
                <header className="flex items-start gap-3 border-b border-[var(--border-subtle)] px-6 pb-4 pt-5">
                    {icon && (
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[var(--brand-navy-50)] text-[var(--brand-navy)] [&_svg]:h-[18px] [&_svg]:w-[18px]">
                            {icon}
                        </span>
                    )}
                    <div className="min-w-0 flex-1">
                        <h2 className="truncate text-[17px] font-semibold leading-snug text-[var(--text-strong)]">{title}</h2>
                        {description && <p className="mt-0.5 text-[13px] text-[var(--text-muted)]">{description}</p>}
                    </div>
                    {meta}
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="-mr-2 -mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[var(--text-faint)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--text-strong)]"
                    >
                        <X className="h-[18px] w-[18px]" />
                    </button>
                </header>

                <div className={`custom-scrollbar flex-1 overflow-y-auto px-6 py-6 ${bodyClassName}`}>{children}</div>

                {footer && (
                    <footer className="flex items-center justify-end gap-2 rounded-b-[inherit] border-t border-[var(--border-subtle)] bg-[var(--surface-page)]/70 px-6 py-4">
                        {footer}
                    </footer>
                )}
        </>
    );

    return (
        <Modal
            opened={opened}
            onClose={onClose}
            centered
            withinPortal
            size={size}
            zIndex={zIndex}
            padding={0}
            radius="lg"
            withCloseButton={false}
            overlayProps={{ backgroundOpacity: 0.35, blur: 2, color: "#1a1715" }}
            classNames={{ content: "admin-modal-content" }}
        >
            {onSubmit ? (
                <form onSubmit={onSubmit} noValidate className={frameClass}>
                    {content}
                </form>
            ) : (
                <div className={frameClass}>{content}</div>
            )}
        </Modal>
    );
}

/** Two-column form section: label + help on the left, fields on the right. */
export function FormSection({
    title,
    description,
    icon,
    children,
}: {
    title: string;
    description?: string;
    icon?: React.ReactNode;
    children: React.ReactNode;
}) {
    return (
        <section className="grid gap-x-8 gap-y-4 border-t border-[var(--border-subtle)] py-6 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-[200px_1fr]">
            <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--text-strong)] [&_svg]:h-4 [&_svg]:w-4 [&_svg]:text-[var(--text-faint)]">
                    {icon}
                    {title}
                </h3>
                {description && <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-muted)]">{description}</p>}
            </div>
            <div className="min-w-0">{children}</div>
        </section>
    );
}

/** Quiet secondary button for modal footers (Mantine-free). */
export function ModalCancel({ onClick, disabled, children = "Cancel" }: { onClick: () => void; disabled?: boolean; children?: React.ReactNode }) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            className="inline-flex h-9 items-center rounded-lg border border-[var(--border-subtle)] bg-white px-3.5 text-[13px] font-medium text-[var(--text-strong)] transition-colors hover:bg-[var(--surface-muted)] disabled:opacity-60"
        >
            {children}
        </button>
    );
}

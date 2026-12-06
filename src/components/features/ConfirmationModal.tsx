"use client";

import React from "react";
import { Modal } from "@mantine/core";
import { AlertTriangle, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button/Button";

interface ConfirmationModalProps {
  opened: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title: string;
  message: React.ReactNode;
  loading?: boolean;
  error?: string | null;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmColor?: string;
  /** "danger" for destructive actions. Defaults to danger when the title mentions delete/remove. */
  tone?: "danger" | "default";
  zIndex?: number;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  opened,
  onClose,
  onConfirm,
  title,
  message,
  loading = false,
  error = null,
  confirmLabel,
  cancelLabel = "Cancel",
  confirmColor,
  tone,
  zIndex = 10000, // IMPORTANT: always above other modals
}) => {
  const danger = tone ? tone === "danger" : /delete|remove/i.test(title);
  const Icon = danger ? AlertTriangle : HelpCircle;

  return (
    <Modal
      opened={opened}
      onClose={() => {
        if (loading) return;
        onClose();
      }}
      centered
      withinPortal
      zIndex={zIndex}
      closeOnClickOutside={!loading}
      closeOnEscape={!loading}
      withCloseButton={false}
      overlayProps={{ backgroundOpacity: 0.35, blur: 2, color: "#1a1715" }}
      trapFocus
      radius="lg"
      size={420}
      padding={0}
    >
      <div className="flex gap-4 p-6">
        <span
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${
            danger ? "bg-[var(--accent-red-50)] text-[var(--accent-red)]" : "bg-[var(--brand-navy-50)] text-[var(--brand-navy)]"
          }`}
        >
          <Icon className="h-5 w-5" strokeWidth={2} />
        </span>
        <div className="min-w-0 pt-1.5">
          <h2 className="text-[15px] font-semibold text-[var(--text-strong)]">{title}</h2>
          <div className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-muted)]">{message}</div>
          {error ? <p className="mt-3 text-[13px] font-medium text-[var(--accent-red)]">{error}</p> : null}
        </div>
      </div>
      <div className="flex justify-end gap-2 border-t border-[var(--border-subtle)] bg-[var(--surface-page)]/60 px-6 py-4">
        <Button variant="outline" color="#615b56" size="sm" onClick={onClose} disabled={loading} className="!border-[var(--border-subtle)] !text-[var(--text-strong)]">
          {cancelLabel}
        </Button>
        <Button
          size="sm"
          onClick={onConfirm}
          loading={loading}
          color={confirmColor ?? (danger ? "var(--accent-red)" : "var(--brand-navy)")}
        >
          {confirmLabel ?? (danger ? "Delete" : "Confirm")}
        </Button>
      </div>
    </Modal>
  );
};

export default ConfirmationModal;

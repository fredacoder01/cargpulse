"use client";

import React from "react";
import { Button } from "@/components/ui/button/Button";
import { Plus } from "lucide-react";
import { MdInbox, MdLocalShipping, MdPayment, MdQuestionAnswer, MdBusiness, MdContactMail, MdSettings } from "react-icons/md";

interface EmptyStateProps {
    icon?: React.ReactNode;
    title: string;
    description?: string;
    action?: {
        label: string;
        onClick: () => void;
    };
}

const iconMap: Record<string, React.ReactNode> = {
    parcel: <MdLocalShipping size={44} />,
    payment: <MdPayment size={44} />,
    faq: <MdQuestionAnswer size={44} />,
    project: <MdBusiness size={44} />,
    contact: <MdContactMail size={44} />,
    service: <MdSettings size={44} />,
    default: <MdInbox size={44} />,
};

const EmptyState: React.FC<EmptyStateProps> = ({
    icon,
    title,
    description,
    action,
}) => {
    const displayIcon = icon || iconMap.default;

    return (
        <div className="flex items-center justify-center rounded-xl border border-dashed border-[var(--border-strong)] px-6 py-16">
            <div className="text-center max-w-md">
                <div className="flex justify-center mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--text-faint)] [&_svg]:!h-6 [&_svg]:!w-6">
                        {displayIcon}
                    </div>
                </div>
                <h3 className="text-base font-semibold mb-1 text-[var(--text-strong)]">
                    {title}
                </h3>
                {description && (
                    <p className="text-[13px] text-[var(--text-muted)] mb-5">
                        {description}
                    </p>
                )}
                {action && (
                    <Button onClick={action.onClick} color="brandOrange" size="sm" leftSection={<Plus className="h-4 w-4" />}>
                        {action.label}
                    </Button>
                )}
            </div>
        </div>
    );
};

export default EmptyState;

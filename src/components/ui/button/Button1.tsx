import React, { ButtonHTMLAttributes } from "react";

interface Button1Props extends ButtonHTMLAttributes<HTMLButtonElement> {
    isLoading: boolean;
    loadingText: string;
    text: string;
}

const Button1: React.FC<Button1Props> = ({
    isLoading,
    loadingText,
    text,
    type = "submit",
    onClick,
    className,
    ...props
}) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (onClick) {
            onClick(e);
        }
    };

    return (
        <button
            type={type}
            disabled={isLoading}
            onClick={handleClick}
            className={[
                "flex h-10 w-full cursor-pointer items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-navy)] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[var(--brand-navy-600)] disabled:opacity-50",
                className,
            ]
                .filter(Boolean)
                .join(" ")}
            {...props}
        >
            {isLoading ? loadingText : text}
        </button>
    );
};

export default Button1;

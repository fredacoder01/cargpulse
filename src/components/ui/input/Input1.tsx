import React from 'react';
import { IconType } from 'react-icons';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';

interface Input1Props {
    label: string;
    placeholder?: string;
    type?: string;
    error?: string;
    Icon?: IconType;
    id: string;
    register: any;
    showPassword?: boolean;
    setShowPassword?: React.Dispatch<React.SetStateAction<boolean>>;
    /** Omit bottom margin on input (e.g. inline with a button in a row) */
    dense?: boolean;
}

const Input1: React.FC<Input1Props> = ({
    label,
    placeholder,
    type = 'text',
    error,
    Icon,
    id,
    register,
    showPassword,
    setShowPassword,
    dense = false,
}) => {
    const computedType =
        type === 'password' && typeof showPassword !== 'undefined'
            ? (showPassword ? 'text' : 'password')
            : type;

    return (
        <div className="w-full">
            <label
                htmlFor={id}
                className="mb-1 block text-[13px] font-medium text-[var(--text-strong)]"
            >
                {label}
            </label>

            <div className="relative">
                <input
                    type={computedType}
                    id={id}
                    placeholder={placeholder}
                    {...register(id)}
                    className={`box-border h-10 w-full touch-manipulation rounded-lg border bg-[var(--surface-card)] px-3 pr-10 text-[13px] text-[var(--text-strong)] placeholder:text-[var(--text-faint)] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-4 focus:ring-[var(--brand-navy)]/10 focus:border-[var(--brand-navy)] ${dense ? 'mb-0' : 'mb-4'} ${error ? 'border-[var(--accent-red)] focus:ring-[var(--accent-red)]/20 focus:border-[var(--accent-red)]' : 'border-[var(--border-strong)]'
                        } ${Icon ? 'pl-10' : 'pl-3'}`}
                />

                {Icon && (
                    <div className="pointer-events-none absolute bottom-0 left-0 top-0 flex items-center pl-3" style={error ? { bottom: '1rem' } : undefined}>
                        <Icon className="block h-4 w-4 text-[var(--text-faint)]" />
                    </div>
                )}

                {typeof setShowPassword !== 'undefined' && (
                    <button
                        type="button"
                        className="absolute right-0 top-0 grid h-10 w-10 place-items-center pr-3 text-[var(--text-muted)]"
                        onClick={() => setShowPassword(prev => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                        {showPassword ? (
                            <AiOutlineEye className="block h-4 w-4" />
                        ) : (
                            <AiOutlineEyeInvisible className="block h-4 w-4" />
                        )}
                    </button>
                )}
            </div>

            {error && <span className="mt-1 block text-xs text-[var(--accent-red)]">{error}</span>}
        </div>
    );
};

export default Input1;

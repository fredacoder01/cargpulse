"use client";

import { useTheme } from '@/contexts/ThemeContext';
import { BiSun } from 'react-icons/bi';
import { IoMoonOutline } from "react-icons/io5";
import { motion } from 'framer-motion';

type ThemeSwitcherProps = {
    className?: string;
    /** Use on navy/dark bars (e.g. marketing header) for contrast */
    onDarkSurface?: boolean;
};

const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
    className = "",
    onDarkSurface = false,
}) => {
    const { theme, toggleTheme } = useTheme();

    const surface =
        onDarkSurface
            ? "border-white/30 bg-white/10"
            : "border-[var(--bg-general-light)] bg-(--bg-general-lighter)";

    return (
        <motion.div
            className={`cursor-pointer rounded-full border-[0.5px] p-2 ${surface} ${className}`}
            onClick={toggleTheme}
            whileTap={{ scale: 0.9 }}
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
        >
            {theme === "light" ? (
                <IoMoonOutline
                    size={24}
                    className={onDarkSurface ? "text-white" : "text-navy dark:text-white"}
                />
            ) : (
                <BiSun size={24} className="text-white" />
            )}
        </motion.div>
    );
};

export default ThemeSwitcher;
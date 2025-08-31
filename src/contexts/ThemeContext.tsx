// src/contexts/ThemeContext.tsx
import { STORAGE_KEYS } from '@/config/constants';
import type { Theme } from '@/types/common';
import React, { createContext, useContext, useEffect, useState } from 'react';

interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    toggleTheme: () => void;
    isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

interface ThemeProviderProps {
    children: React.ReactNode;
    defaultTheme?: Theme;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
    children,
    defaultTheme = 'system',
}) => {
    const [theme, setTheme] = useState<Theme>(() => {
        const storedTheme = localStorage.getItem(STORAGE_KEYS.THEME) as Theme;
        return storedTheme || defaultTheme;
    });

    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');

        if (theme === 'system') {
            const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
                .matches
                ? 'dark'
                : 'light';
            root.classList.add(systemTheme);
            setIsDark(systemTheme === 'dark');
        } else {
            root.classList.add(theme);
            setIsDark(theme === 'dark');
        }
    }, [theme]);

    const handleSetTheme = (newTheme: Theme) => {
        localStorage.setItem(STORAGE_KEYS.THEME, newTheme);
        setTheme(newTheme);
    };

    const toggleTheme = () => {
        if (theme === 'light') {
            handleSetTheme('dark');
        } else if (theme === 'dark') {
            handleSetTheme('system');
        } else {
            handleSetTheme('light');
        }
    };

    const value: ThemeContextType = {
        theme,
        setTheme: handleSetTheme,
        toggleTheme,
        isDark,
    };

    return (
        <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
    );
};

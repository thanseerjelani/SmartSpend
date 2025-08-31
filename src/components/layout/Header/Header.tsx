// src/components/layout/Header/Header.tsx
import { APP_CONFIG } from '@/config/constants';
import { useTheme } from '@/contexts/ThemeContext';
import { Menu, Monitor, Moon, Sun } from 'lucide-react';
import React from 'react';

const Header: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    const getThemeIcon = () => {
        switch (theme) {
            case 'light':
                return <Sun className="h-5 w-5" />;
            case 'dark':
                return <Moon className="h-5 w-5" />;
            default:
                return <Monitor className="h-5 w-5" />;
        }
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm">
            <div className="container-padding">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo and Title */}
                    <div className="flex items-center space-x-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 text-white">
                            💳
                        </div>
                        <div>
                            <h1 className="text-lg font-semibold text-foreground">
                                {APP_CONFIG.name}
                            </h1>
                            <p className="text-xs text-muted-foreground hidden sm:block">
                                {APP_CONFIG.description}
                            </p>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-4">
                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background hover:bg-accent transition-colors focus-ring"
                            title={`Current theme: ${theme}`}
                        >
                            {getThemeIcon()}
                        </button>

                        {/* Mobile Menu Button */}
                        <button className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background hover:bg-accent transition-colors focus-ring md:hidden">
                            <Menu className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
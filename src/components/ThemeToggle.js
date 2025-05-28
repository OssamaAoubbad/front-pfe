// src/components/ThemeToggle.js
import React from 'react';
import { Moon, Sun, Monitor } from 'lucide-react';
import { useDarkMode } from '@/hooks/useDarkMode';
import { ThemeMode } from '@/context/DarkModeContext';

export default function ThemeToggle() {
  const { theme, setTheme, darkMode } = useDarkMode();

  const handleClick = () => {
    // Cycle through themes: light -> dark -> system -> light
    switch (theme) {
      case ThemeMode.LIGHT:
        setTheme(ThemeMode.DARK);
        break;
      case ThemeMode.DARK:
        setTheme(ThemeMode.SYSTEM);
        break;
      default:
        setTheme(ThemeMode.LIGHT);
    }
  };

  return (
    <button
      onClick={handleClick}
      className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
      aria-label="Toggle dark mode"
    >
      {theme === ThemeMode.LIGHT && <Sun size={20} />}
      {theme === ThemeMode.DARK && <Moon size={20} />}
      {theme === ThemeMode.SYSTEM && <Monitor size={20} />}
    </button>
  );
}
// src/context/DarkModeContext.js
import React, { createContext, useState, useEffect, useMemo } from 'react';

// Enum for theme modes
export const ThemeMode = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system'
};

// Create context with default values
export const DarkModeContext = createContext({
  darkMode: false,
  toggleDarkMode: () => {},
  theme: ThemeMode.LIGHT,
  setTheme: () => {}
});

// Provider component
export function DarkModeProvider({ children }) {
  // Theme state management
  const [theme, setTheme] = useState(() => {
    // Initialize with localStorage value or system preference
    if (typeof window === 'undefined') return ThemeMode.LIGHT;
    
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme && Object.values(ThemeMode).includes(savedTheme)) {
      return savedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? ThemeMode.DARK
      : ThemeMode.LIGHT;
  });

  // Determine if dark mode is active
  const isDarkMode = useMemo(() => {
    if (typeof window === 'undefined') return false;
    
    return theme === ThemeMode.DARK ||
           (theme === ThemeMode.SYSTEM &&
            window.matchMedia('(prefers-color-scheme: dark)').matches);
  }, [theme]);

  // Effect to apply theme to document
  useEffect(() => {
    const root = document.documentElement;
    
    // Handle light/dark theme
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    
    // Save theme preference
    localStorage.setItem('theme', theme);
  }, [theme, isDarkMode]);

  // Add listener for system preference changes
  useEffect(() => {
    if (theme !== ThemeMode.SYSTEM) return;
    
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = () => {
      // This will trigger a re-render which will update isDarkMode
      setTheme(ThemeMode.SYSTEM);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  // Toggle between themes
  const toggleDarkMode = () => {
    setTheme(currentTheme => {
      switch (currentTheme) {
        case ThemeMode.LIGHT: return ThemeMode.DARK;
        case ThemeMode.DARK: return ThemeMode.SYSTEM;
        default: return ThemeMode.LIGHT;
      }
    });
  };

  // Memoize context value
  const contextValue = useMemo(() => ({
    darkMode: isDarkMode,
    toggleDarkMode,
    theme,
    setTheme
  }), [isDarkMode, theme]);

  return (
    <DarkModeContext.Provider value={contextValue}>
      {children}
    </DarkModeContext.Provider>
  );
}

export default DarkModeProvider;
// src/context/ThemeContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchSiteSettings } from '../services/api';

const ThemeContext = createContext();

export const ThemeProvider = ({ children, userId }) => {
  const [themeSettings, setThemeSettings] = useState({
    theme: 'academic',
    colors: {
      primary: '#1976d2',
      secondary: '#dc004e',
      background: '#ffffff',
      text: '#333333'
    },
    fonts: {
      heading: 'Roboto, sans-serif',
      body: 'Arial, sans-serif',
      headingSize: 24,
      bodySize: 16
    },
    navigation: [],
    visibleSections: {
      profile: true,
      cv: true,
      publications: true,
      courses: true,
      research: true,
      conferences: true,
      contact: true
    }
  });
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTheme = async () => {
      try {
        setLoading(true);
        if (userId) {
          const settings = await fetchSiteSettings(userId);
          setThemeSettings(settings);
        }
      } catch (error) {
        console.error('Error loading theme settings:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadTheme();
  }, [userId]);

  return (
    <ThemeContext.Provider value={{ themeSettings, loading }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

export default ThemeContext;
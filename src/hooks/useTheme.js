// src/hooks/useTheme.js
import { useContext } from 'react';
import ThemeContext from '../context/ThemeContext';

// Hook personnalisé pour accéder facilement au contexte de thème
const useTheme = () => {
  const context = useContext(ThemeContext);
  
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  
  return context;
};

export default useTheme;
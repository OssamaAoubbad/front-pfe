// src/App.jsx

import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider } from './context/AuthContext';
import { DarkModeProvider } from './context/DarkModeContext';
import Routes from './routes';

function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <DarkModeProvider>
          <Routes />
        </DarkModeProvider>
      </AuthProvider>
    </HelmetProvider>
  );
}

export default App;


/*


// src/App.jsx
import React, { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import AppRoutes from './routes';
import InactivityWarning from './components/auth/InactivityWarning';
import './App.css';

function App() {
  useEffect(() => {
    // Écouter les événements d'authentification globaux
    const handleAutoLogout = (event) => {
      const { reason, message } = event.detail;
      
      // Afficher un toast ou notification
      console.log(`Auto logout: ${reason} - ${message}`);
      
      // Optionnel : Afficher une notification toast
      // toast.error(message);
    };

    const handleInactivityWarning = (event) => {
      const { message } = event.detail;
      console.log(`Avertissement inactivité: ${message}`);
    };

    window.addEventListener('auth:auto-logout', handleAutoLogout);
    window.addEventListener('auth:inactivity-warning', handleInactivityWarning);

    return () => {
      window.removeEventListener('auth:auto-logout', handleAutoLogout);
      window.removeEventListener('auth:inactivity-warning', handleInactivityWarning);
    };
  }, []);

  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="App">
          <AppRoutes />
          <InactivityWarning />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

*/
// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ErrorBoundary } from 'react-error-boundary';
import { Toaster } from 'react-hot-toast';

// Importation des contextes
//import { AuthProvider } from './context/AuthContext';
import { AuthProvider } from './context/AuthContext';
import { DarkModeProvider } from './context/DarkModeContext';
import FinalCustomizationPreview from './pages/site/FinalCustomizationPreview';
// Importation des styles et configurations
import './index.css';

import './i18n';

// Composant principal
import App from './App';
import SiteBuilderApp from './pages/site/siteBuilders';


// Composant de gestion des erreurs
const ErrorFallback = ({ error, resetErrorBoundary }) => {
  return (
    <div 
      role="alert" 
      className="flex flex-col items-center justify-center min-h-screen bg-red-50 dark:bg-red-900 text-center p-4"
    >
      <h1 className="text-2xl font-bold text-red-600 dark:text-red-200 mb-4">
        Oops! Une erreur est survenue
      </h1>
      <pre className="text-red-500 dark:text-red-300 mb-4 max-w-md overflow-x-auto">
        {error.message}
      </pre>
      <button 
        onClick={resetErrorBoundary}
        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
      >
        Réessayer
      </button>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <ErrorBoundary 
      FallbackComponent={ErrorFallback}
      onReset={() => {
        // Réinitialisation optionnelle
        localStorage.clear();
        window.location.href = '/';
      }}
    >
      <HelmetProvider>
        <AuthProvider>
          <DarkModeProvider>
            <BrowserRouter>
              {/* Notifications globales */}
              <Toaster 
                position="top-right"
                toastOptions={{
                  success: { duration: 3000 },
                  error: { duration: 5000 }
                }}
              />
              
              <App />
            </BrowserRouter>
          </DarkModeProvider>
        </AuthProvider>
      </HelmetProvider>
    </ErrorBoundary>
  </React.StrictMode>
);
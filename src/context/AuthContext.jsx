// src/context/AuthContext.jsx
import React, { useState, useEffect, createContext, useContext } from 'react';
import authService from '../services/api/auth.service';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
    
    // Écouter les événements d'authentification
    const handleAuthChange = () => checkAuthStatus();
    const handleLogout = () => {
      setUser(null);
      setIsAuthenticated(false);
      setIsLoading(false);
    };
    const handleUserUpdate = (event) => {
      setUser(event.detail.user);
    };

    // Ajouter tous les listeners
    window.addEventListener('auth:login', handleAuthChange);
    window.addEventListener('auth:logout', handleLogout);
    window.addEventListener('auth:auto-logout', handleLogout);
    window.addEventListener('auth:logout-other-tab', handleLogout);
    window.addEventListener('auth:user-updated', handleUserUpdate);
    window.addEventListener('auth:token-refreshed', handleAuthChange);

    return () => {
      window.removeEventListener('auth:login', handleAuthChange);
      window.removeEventListener('auth:logout', handleLogout);
      window.removeEventListener('auth:auto-logout', handleLogout);
      window.removeEventListener('auth:logout-other-tab', handleLogout);
      window.removeEventListener('auth:user-updated', handleUserUpdate);
      window.removeEventListener('auth:token-refreshed', handleAuthChange);
    };
  }, []);

  const checkAuthStatus = async () => {
    setIsLoading(true);
    
    try {
      if (authService.isAuthenticated()) {
        // Valider la session
        const isValid = authService.validateSession();
        
        if (isValid) {
          const userData = authService.getCurrentUser();
          setUser(userData);
          setIsAuthenticated(true);
        } else {
          setUser(null);
          setIsAuthenticated(false);
        }
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error('Erreur vérification auth:', error);
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email, password, rememberMe = false) => {
    setIsLoading(true);
    const result = await authService.login(email, password, rememberMe);
    
    if (result.success) {
      setUser(result.user);
      setIsAuthenticated(true);
      
      // Déclencher événement pour autres composants
      window.dispatchEvent(new CustomEvent('auth:login', { 
        detail: { user: result.user } 
      }));
    }
    
    setIsLoading(false);
    return result;
  };

  const signup = async (userData) => {
    setIsLoading(true);
    const result = await authService.signup(userData);
    
    if (result.success) {
      setUser(result.user);
      setIsAuthenticated(true);
      
      window.dispatchEvent(new CustomEvent('auth:login', { 
        detail: { user: result.user } 
      }));
    }
    
    setIsLoading(false);
    return result;
  };

  const logout = async (logoutAllDevices = false) => {
    setIsLoading(true);
    await authService.logout(logoutAllDevices);
    
    setUser(null);
    setIsAuthenticated(false);
    setIsLoading(false);
    
    window.dispatchEvent(new CustomEvent('auth:logout'));
  };

  // Méthode pour mettre à jour l'utilisateur (utile pour l'upload d'image)
  const updateUser = (userData) => {
    authService.updateUser(userData);
    setUser(userData);
  };

  const hasRole = (role) => {
    return authService.hasRole(role);
  };

  const isAdmin = () => {
    return authService.isAdmin();
  };

  const getSessionInfo = () => {
    return authService.getSessionInfo();
  };

  const value = {
    user,
    setUser: updateUser, // Utiliser updateUser au lieu de setUser direct
    isAuthenticated,
    isLoading,
    login,
    signup,
    logout,
    hasRole,
    isAdmin,
    checkAuthStatus,
    getSessionInfo
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook useAuth
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
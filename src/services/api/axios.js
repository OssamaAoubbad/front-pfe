// src/services/axios.js
import axios from 'axios';
import { secureStorage } from '../../utils/secureStorage';
// Configuration de base
const API_URL = 'http://localhost:8080/api';

// Créer une instance d'Axios
const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Variables pour éviter les appels multiples de refresh
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Intercepteur pour ajouter le token à chaque requête
axiosInstance.interceptors.request.use(
  (config) => {
    const token = secureStorage.getAccessToken();
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
      
      // Mettre à jour l'activité
      secureStorage.updateActivity();
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour gérer les réponses et le refresh automatique
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    
    // Si erreur 401 et qu'on n'a pas déjà essayé de rafraîchir
    if (error.response?.status === 401 && !originalRequest._retry) {
      
      // Si refresh déjà en cours, mettre en file d'attente
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(token => {
          originalRequest.headers['Authorization'] = `Bearer ${token}`;
          return axiosInstance(originalRequest);
        }).catch(err => {
          return Promise.reject(err);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshToken = secureStorage.getRefreshToken();
        
        if (!refreshToken) {
          throw new Error('No refresh token available');
        }

        console.log('Tentative de refresh du token...');

        // Appel au endpoint de refresh
        const response = await axios.post(`${API_URL}/auth/refresh`, {
          refreshToken: refreshToken
        });

        console.log('Refresh token réussi');

        const { accessToken, refreshToken: newRefreshToken, expiresIn, user } = response.data;

        // Mettre à jour les tokens dans secureStorage
        const currentUser = secureStorage.getUser();
        secureStorage.setAuthData(
          accessToken,
          newRefreshToken || refreshToken,
          user || currentUser,
          expiresIn
        );

        // Mettre à jour l'en-tête de la requête originale
        originalRequest.headers['Authorization'] = `Bearer ${accessToken}`;
        
        // Traiter toutes les requêtes en attente
        processQueue(null, accessToken);
        
        // Émettre un événement pour notifier le refresh
        window.dispatchEvent(new CustomEvent('auth:token-refreshed'));
        
        return axiosInstance(originalRequest);

      } catch (refreshError) {
        console.error('Erreur refresh token:', refreshError);
        
        // Le refresh a échoué
        processQueue(refreshError, null);
        handleAuthError('token_refresh_failed');
        
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }
    
    return Promise.reject(error);
  }
);

// Fonction pour gérer les erreurs d'authentification
const handleAuthError = (reason = 'unknown') => {
  console.log(`Erreur authentification: ${reason}`);
  
  // Nettoyer les données
  secureStorage.clearAll();
  
  // Déclencher un événement pour notifier l'app
  const event = new CustomEvent('auth:error', {
    detail: { reason }
  });
  window.dispatchEvent(event);
  
  // Déclencher l'événement de logout
  const logoutEvent = new CustomEvent('auth:logout', {
    detail: { reason }
  });
  window.dispatchEvent(logoutEvent);
};

// Fonctions utilitaires exportées
export const isAuthenticated = () => secureStorage.isAuthenticated();

export const getCurrentUser = () => secureStorage.getUser();

export const hasRole = (role) => {
  const user = getCurrentUser();
  return user?.roles?.includes(`ROLE_${role.toUpperCase()}`);
};

export const logout = async () => {
  try {
    const refreshToken = secureStorage.getRefreshToken();
    if (refreshToken) {
      // Appeler l'endpoint de logout
      await axiosInstance.post('/auth/logout', {
        refreshToken: refreshToken
      });
    }
  } catch (error) {
    console.error('Erreur lors du logout:', error);
  } finally {
    secureStorage.clearAll();
    handleAuthError('manual_logout');
  }
};

export default axiosInstance;
// src/services/api/auth.service.js
import axiosInstance from './axios';
import { secureStorage } from '../../utils/secureStorage';
class AuthService {
  constructor() {
    // Configuration de l'inactivité
    this.inactivityTime = 30 * 60 * 1000; // 30 minutes
    this.inactivityTimer = null;
    this.warningTimer = null;
    this.warningTime = 25 * 60 * 1000; // Avertissement 5 minutes avant
    
    this.initializeInactivityTracking();
    this.initializeStorageEvents();
  }

  // ==================== AUTHENTIFICATION ====================

  async login(email, password, rememberMe = false) {
    try {
      console.log(`Login attempt with email: ${email}, rememberMe: ${rememberMe}`);
      
      const response = await axiosInstance.post('/auth/login', {
        email,
        password
      });

      console.log('Login response:', response.data);

      const { accessToken, refreshToken, user, expiresIn } = response.data;

      if (!accessToken || !user) {
        throw new Error('Réponse de connexion invalide');
      }

      // Initialiser secureStorage avec le bon type de storage
      secureStorage.initialize(rememberMe);
      
      // Sauvegarder les données d'authentification
      secureStorage.setAuthData(accessToken, refreshToken, user, expiresIn);

      console.log('Auth data saved successfully');

      // Démarrer le suivi d'inactivité
      this.startInactivityTracking();

      return {
        success: true,
        user,
        message: 'Connexion réussie'
      };

    } catch (error) {
      console.error("Login error:", error);
      
      let errorMessage = 'Erreur de connexion';
      if (error.response) {
        errorMessage = error.response.data?.error || error.response.data?.message || errorMessage;
      }

      return {
        success: false,
        error: errorMessage
      };
    }
  }

  async signup(userData) {
    try {
      console.log('Signup attempt:', userData.email);
      
      const response = await axiosInstance.post('/auth/signup', userData);
      
      if (response.data) {
        console.log('Signup success, attempting auto-login...');
        // Auto-login après inscription (pas de remember me par défaut)
        return await this.login(userData.email, userData.password, false);
      }

      return {
        success: true,
        message: 'Inscription réussie'
      };

    } catch (error) {
      console.error("Signup error:", error);
      
      let errorMessage = 'Erreur lors de l\'inscription';
      if (error.response) {
        errorMessage = error.response.data?.message || error.response.data?.error || errorMessage;
      }

      return {
        success: false,
        error: errorMessage
      };
    }
  }

  async logout(logoutAllDevices = false) {
    try {
      const refreshToken = secureStorage.getRefreshToken();
      
      if (refreshToken) {
        console.log('Logout request to server...');
        await axiosInstance.post('/auth/logout', {
          refreshToken,
          logoutAllDevices
        });
      }
    } catch (error) {
      console.error('Erreur logout serveur:', error);
    } finally {
      this.clearAuthData();
      this.stopInactivityTracking();
      console.log("Logged out successfully");
    }
  }

  // ==================== GESTION DES DONNÉES ====================

  getCurrentUser() {
    return secureStorage.getUser();
  }

  isAuthenticated() {
    return secureStorage.isAuthenticated();
  }

  hasRole(role) {
    const user = this.getCurrentUser();
    return user?.roles?.includes(`ROLE_${role.toUpperCase()}`);
  }

  isAdmin() {
    return this.hasRole('ADMIN');
  }

  // Mettre à jour les données utilisateur
  updateUser(userData) {
    const currentUser = this.getCurrentUser();
    if (currentUser) {
      const updatedUser = { ...currentUser, ...userData };
      secureStorage.setUser(updatedUser);
      
      // Émettre un événement pour notifier la mise à jour
      window.dispatchEvent(new CustomEvent('auth:user-updated', {
        detail: { user: updatedUser }
      }));
    }
  }

  // ==================== GESTION DE L'INACTIVITÉ ====================

  initializeInactivityTracking() {
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    events.forEach(event => {
      document.addEventListener(event, this.resetInactivityTimer.bind(this), true);
    });
  }

  startInactivityTracking() {
    if (!this.isAuthenticated()) return;
    this.resetInactivityTimer();
  }

  resetInactivityTimer() {
    if (!this.isAuthenticated()) return;

    // Mettre à jour l'activité
    secureStorage.updateActivity();

    // Nettoyer les anciens timers
    if (this.inactivityTimer) {
      clearTimeout(this.inactivityTimer);
    }
    if (this.warningTimer) {
      clearTimeout(this.warningTimer);
    }

    // Timer d'avertissement
    this.warningTimer = setTimeout(() => {
      this.showInactivityWarning();
    }, this.warningTime);

    // Timer de logout automatique
    this.inactivityTimer = setTimeout(() => {
      this.handleInactivityLogout();
    }, this.inactivityTime);
  }

  showInactivityWarning() {
    const event = new CustomEvent('auth:inactivity-warning', {
      detail: {
        message: 'Votre session va expirer dans 5 minutes',
        timeLeft: 5 * 60
      }
    });
    window.dispatchEvent(event);
  }

  handleInactivityLogout() {
    console.log('Session expirée par inactivité');
    this.logout();
    
    const event = new CustomEvent('auth:auto-logout', {
      detail: {
        reason: 'inactivity',
        message: 'Session expirée par inactivité'
      }
    });
    window.dispatchEvent(event);
  }

  stopInactivityTracking() {
    if (this.inactivityTimer) {
      clearTimeout(this.inactivityTimer);
      this.inactivityTimer = null;
    }
    if (this.warningTimer) {
      clearTimeout(this.warningTimer);
      this.warningTimer = null;
    }
  }

  // ==================== MÉTHODES UTILITAIRES ====================

  clearAuthData() {
    secureStorage.clearAll();
  }

  validateSession() {
    return secureStorage.checkTokenValidity();
  }

  getSessionInfo() {
    return secureStorage.getSessionInfo();
  }

  // Synchronisation entre onglets
  initializeStorageEvents() {
    window.addEventListener('storage', (event) => {
      // Si logout dans un autre onglet
      if (event.key === 'accessToken' && !event.newValue) {
        console.log('Logout détecté dans un autre onglet');
        this.clearAuthData();
        this.stopInactivityTracking();
        
        const logoutEvent = new CustomEvent('auth:logout-other-tab');
        window.dispatchEvent(logoutEvent);
      }
    });
  }
}

// Créer une instance unique
const authService = new AuthService();

// Export par défaut
export default authService;
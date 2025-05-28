// src/utils/secureStorage.js
class SecureStorage {
  constructor() {
    this.storage = null;
    this.rememberMe = false;
    this.inactivityTime = 30 * 60 * 1000; // 30 minutes
  }

  // Initialiser le type de storage selon le choix utilisateur
  initialize(rememberMe = false) {
    this.rememberMe = rememberMe;
    this.storage = rememberMe ? localStorage : sessionStorage;
  }

  // Sauvegarder les tokens et les données utilisateur
  setAuthData(accessToken, refreshToken, user, expiresIn) {
    if (!this.storage) {
      throw new Error('Storage not initialized');
    }

    // Sauvegarder les tokens
    this.storage.setItem('accessToken', accessToken);
    this.storage.setItem('refreshToken', refreshToken);
    this.storage.setItem('user', JSON.stringify(user));
    this.storage.setItem('loginTime', Date.now().toString());
    this.storage.setItem('lastActivity', Date.now().toString());
    this.storage.setItem('rememberMe', this.rememberMe.toString());
    
    // Sauvegarder l'expiration si fournie
    if (expiresIn) {
      this.storage.setItem('expiresAt', (Date.now() + (expiresIn * 1000)).toString());
    }
  }

  // Récupérer l'access token avec vérification
  getAccessToken() {
    // Vérifier d'abord dans les deux storages si pas initialisé
    if (!this.storage) {
      const sessionToken = sessionStorage.getItem('accessToken');
      const localToken = localStorage.getItem('accessToken');
      
      if (sessionToken) {
        this.storage = sessionStorage;
        this.rememberMe = false;
        return this.checkTokenValidity() ? sessionToken : null;
      } else if (localToken) {
        this.storage = localStorage;
        this.rememberMe = true;
        return this.checkTokenValidity() ? localToken : null;
      }
      return null;
    }

    return this.checkTokenValidity() ? this.storage.getItem('accessToken') : null;
  }

  // Récupérer le refresh token
  getRefreshToken() {
    const storage = this.getActiveStorage();
    return storage ? storage.getItem('refreshToken') : null;
  }

  // Récupérer les données utilisateur
  getUser() {
    const storage = this.getActiveStorage();
    if (!storage) return null;

    const userData = storage.getItem('user');
    try {
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Erreur parsing user data:', error);
      return null;
    }
  }

  // Mettre à jour les données utilisateur
  setUser(user) {
    const storage = this.getActiveStorage();
    if (storage && user) {
      storage.setItem('user', JSON.stringify(user));
    }
  }

  // Mettre à jour l'activité
  updateActivity() {
    const storage = this.getActiveStorage();
    if (storage) {
      storage.setItem('lastActivity', Date.now().toString());
    }
  }

  // Vérifier la validité du token (inactivité)
  checkTokenValidity() {
    const storage = this.getActiveStorage();
    if (!storage) return false;

    const lastActivity = storage.getItem('lastActivity');
    if (!lastActivity) return true;

    const timeSinceLastActivity = Date.now() - parseInt(lastActivity);
    if (timeSinceLastActivity > this.inactivityTime) {
      console.log('Session expirée par inactivité');
      this.clearAll();
      return false;
    }

    return true;
  }

  // Obtenir le storage actif
  getActiveStorage() {
    if (this.storage) return this.storage;

    // Déterminer quel storage est utilisé
    if (localStorage.getItem('accessToken')) {
      this.storage = localStorage;
      this.rememberMe = true;
      return localStorage;
    } else if (sessionStorage.getItem('accessToken')) {
      this.storage = sessionStorage;
      this.rememberMe = false;
      return sessionStorage;
    }

    return null;
  }

  // Nettoyer toutes les données
  clearAll() {
    // Nettoyer localStorage
    const localKeys = ['accessToken', 'refreshToken', 'user', 'loginTime', 'lastActivity', 'rememberMe', 'expiresAt'];
    localKeys.forEach(key => localStorage.removeItem(key));

    // Nettoyer sessionStorage
    const sessionKeys = ['accessToken', 'refreshToken', 'user', 'loginTime', 'lastActivity', 'rememberMe', 'expiresAt'];
    sessionKeys.forEach(key => sessionStorage.removeItem(key));

    // Réinitialiser
    this.storage = null;
    this.rememberMe = false;
  }

  // Vérifier si l'utilisateur est authentifié
  isAuthenticated() {
    const token = this.getAccessToken();
    const user = this.getUser();
    return !!(token && user);
  }

  // Obtenir les informations de session
  getSessionInfo() {
    const storage = this.getActiveStorage();
    if (!storage) return null;

    return {
      loginTime: storage.getItem('loginTime'),
      lastActivity: storage.getItem('lastActivity'),
      rememberMe: storage.getItem('rememberMe') === 'true',
      storageType: storage === localStorage ? 'localStorage' : 'sessionStorage'
    };
  }

  // Vérifier si remember me est activé
  isRememberMeEnabled() {
    const storage = this.getActiveStorage();
    return storage?.getItem('rememberMe') === 'true';
  }
}

// Créer une instance unique
export const secureStorage = new SecureStorage();
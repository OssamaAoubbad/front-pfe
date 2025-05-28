import { secureStorage } from './secureStorage';

class InactivityManager {
  constructor() {
    this.inactivityTimer = null;
    this.warningTimer = null;
    this.inactivityTime = 30 * 60 * 1000; // 30 minutes
    this.warningTime = 25 * 60 * 1000; // 25 minutes (avertissement 5min avant)
    this.heartbeatInterval = null;
    this.onLogout = null;
    this.onWarning = null;
  }

  // Initialiser le gestionnaire d'inactivité
  initialize(onLogout, onWarning) {
    this.onLogout = onLogout;
    this.onWarning = onWarning;
    this.startTracking();
    this.startHeartbeat();
  }

  // Démarrer le suivi d'activité
  startTracking() {
    // Événements qui indiquent une activité utilisateur
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    events.forEach(event => {
      document.addEventListener(event, this.resetTimer.bind(this), true);
    });

    this.resetTimer();
  }

  // Réinitialiser le timer d'inactivité
  resetTimer() {
    // Mettre à jour l'activité dans le storage
    secureStorage.updateActivity();
    
    // Réinitialiser les timers
    if (this.inactivityTimer) {
      clearTimeout(this.inactivityTimer);
    }
    if (this.warningTimer) {
      clearTimeout(this.warningTimer);
    }

    // Timer d'avertissement (5 minutes avant logout)
    this.warningTimer = setTimeout(() => {
      if (this.onWarning) {
        this.onWarning();
      }
    }, this.warningTime);

    // Timer de logout automatique
    this.inactivityTimer = setTimeout(() => {
      if (this.onLogout) {
        this.onLogout('inactivity');
      }
    }, this.inactivityTime);
  }

  // Démarrer le heartbeat (vérification périodique côté serveur)
  startHeartbeat() {
    this.heartbeatInterval = setInterval(() => {
      if (secureStorage.isAuthenticated()) {
        // Optionnel : ping au serveur pour vérifier la session
        this.checkServerSession();
      }
    }, 5 * 60 * 1000); // Toutes les 5 minutes
  }

  // Vérifier la session côté serveur (optionnel)
  async checkServerSession() {
    try {
      // Appel léger au serveur pour vérifier la session
      const response = await fetch('/api/auth/heartbeat', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${secureStorage.getAccessToken()}`
        }
      });

      if (response.status === 401) {
        if (this.onLogout) {
          this.onLogout('server_session_expired');
        }
      }
    } catch (error) {
      console.error('Erreur heartbeat:', error);
    }
  }

  // Nettoyer les timers
  cleanup() {
    if (this.inactivityTimer) {
      clearTimeout(this.inactivityTimer);
    }
    if (this.warningTimer) {
      clearTimeout(this.warningTimer);
    }
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
    }
  }
}

export const inactivityManager = new InactivityManager();
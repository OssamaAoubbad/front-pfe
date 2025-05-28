// src/services/api/profileApi.js
import axiosInstance from './axios';

const cache = new Map();
const cacheTimeout = 5 * 60 * 1000; // 5 minutes

const profileApi = {
  // ========== Profile CRUD ==========

  async getUserProfile(userId) {
    try {
      const response = await axiosInstance.get(`/users/${userId}/profile`);
      return response.data.data || response.data;
    } catch (error) {
      console.error('Error fetching user profile:', error);
      throw profileApi.handleError(error);
    }
  },

  async getCurrentUserProfile() {
    try {
      const response = await axiosInstance.get('/users/profile/me');
      return response.data.data || response.data;
    } catch (error) {
      console.error('Error fetching current user profile:', error);
      throw profileApi.handleError(error);
    }
  },

  async updateUserProfile(userId, profileData) {
    try {
      const response = await axiosInstance.put(`/users/${userId}/profile`, profileData);
      return response.data.data || response.data;
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw profileApi.handleError(error);
    }
  },

  // ========== Profile Picture ==========

  async uploadProfilePicture(userId, file) {
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await axiosInstance.post('/users/me/profile-picture', formData, {
    
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return response.data.data || response.data;
    } catch (error) {
      console.error('Error uploading profile picture:', error);
      throw profileApi.handleError(error);
    }
  },

  async deleteProfilePicture(userId) {
    try {
      const response = await axiosInstance.delete(`/users/${userId}/profile-picture`);
      return response.data;
    } catch (error) {
      console.error('Error deleting profile picture:', error);
      throw profileApi.handleError(error);
    }
  },

  // ========== External Profiles ==========

  async getExternalProfiles(userId) {
    try {
      const response = await axiosInstance.get(`/users/${userId}/external-profiles`);
      return response.data.data || response.data;
    } catch (error) {
      console.error('Error fetching external profiles:', error);
      throw profileApi.handleError(error);
    }
  },

  async addExternalProfile(userId, externalProfile) {
    try {
      const response = await axiosInstance.post(`/users/${userId}/external-profiles`, externalProfile);
      return response.data.data || response.data;
    } catch (error) {
      console.error('Error adding external profile:', error);
      throw profileApi.handleError(error);
    }
  },

  async removeExternalProfile(userId, externalProfileId) {
    try {
      const response = await axiosInstance.delete(`/users/${userId}/external-profiles/${externalProfileId}`);
      return response.data;
    } catch (error) {
      console.error('Error removing external profile:', error);
      throw profileApi.handleError(error);
    }
  },

  // ========== Profile Statistics ==========

  async getProfileStats(userId) {
    try {
      const response = await axiosInstance.get(`/users/${userId}/stats`);
      return response.data.data || response.data;
    } catch (error) {
      console.error('Error fetching profile stats:', error);
      throw profileApi.handleError(error);
    }
  },

  async validateProfile(userId) {
    try {
      const response = await axiosInstance.post(`/users/${userId}/validate-profile`);
      return response.data.data || response.data;
    } catch (error) {
      console.error('Error validating profile:', error);
      throw profileApi.handleError(error);
    }
  },

  // ========== Utility ==========

  async getSupportedProfileTypes() {
    try {
      const response = await axiosInstance.get('/users/profile-types');
      return response.data.data || response.data;
    } catch (error) {
      console.error('Error fetching supported profile types:', error);
      throw profileApi.handleError(error);
    }
  },

  // ========== Cache ==========

  async getCachedData(key, fetchFunction) {
    const cached = cache.get(key);
    const now = Date.now();

    if (cached && now - cached.timestamp < cacheTimeout) {
      return cached.data;
    }

    try {
      const data = await fetchFunction();
      cache.set(key, { data, timestamp: now });
      return data;
    } catch (error) {
      if (cached) {
        console.warn('Using cached data due to fetch error:', error);
        return cached.data;
      }
      throw error;
    }
  },

  clearCache() {
    cache.clear();
  },

  async getCachedProfileStats(userId) {
    return profileApi.getCachedData(`users/profile-stats-${userId}`, () => profileApi.getProfileStats(userId));
  },

  async getCachedExternalProfiles(userId) {
    return profileApi.getCachedData(`users/external-profiles-${userId}`, () => profileApi.getExternalProfiles(userId));
  },

  async getCachedSupportedTypes() {
    return profileApi.getCachedData('users/supported-types', () => profileApi.getSupportedProfileTypes());
  },

  // ========== Validation côté client ==========

  validateProfileData(profileData) {
    const errors = {};
    if (!profileData.fullName || profileData.fullName.trim().length < 2) {
      errors.fullName = 'Le nom complet doit contenir au moins 2 caractères';
    }
    if (!profileData.email || !profileApi.isValidEmail(profileData.email)) {
      errors.email = 'Adresse email invalide';
    }
    if (profileData.phoneNumber && !profileApi.isValidPhoneNumber(profileData.phoneNumber)) {
      errors.phoneNumber = 'Numéro de téléphone invalide';
    }
    if (profileData.bio && profileData.bio.length > 5000) {
      errors.bio = 'La biographie ne peut pas dépasser 5000 caractères';
    }
    if (profileData.fullName && profileData.fullName.length > 100) {
      errors.fullName = 'Le nom complet ne peut pas dépasser 100 caractères';
    }
    if (profileData.institution && profileData.institution.length > 200) {
      errors.institution = 'Le nom de l\'institution ne peut pas dépasser 200 caractères';
    }
    if (profileData.department && profileData.department.length > 100) {
      errors.department = 'Le nom du département ne peut pas dépasser 100 caractères';
    }
    if (profileData.position && profileData.position.length > 100) {
      errors.position = 'Le poste ne peut pas dépasser 100 caractères';
    }
    if (profileData.officeAddress && profileData.officeAddress.length > 300) {
      errors.officeAddress = 'L\'adresse du bureau ne peut pas dépasser 300 caractères';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  validateExternalProfile(externalProfile) {
    const errors = {};
    const supportedTypes = ['ORCID', 'ResearchGate', 'Google Scholar', 'HAL', 'LinkedIn', 'Academia'];

    if (!externalProfile.profileType || !supportedTypes.includes(externalProfile.profileType)) {
      errors.profileType = 'Type de profil non supporté';
    }
    if (!externalProfile.profileUrl || !externalProfile.profileUrl.startsWith('https://')) {
      errors.profileUrl = 'URL invalide (doit commencer par https://)';
    }
    if (externalProfile.profileType && externalProfile.profileUrl) {
      const isValidUrl = profileApi.validateProfileUrl(externalProfile.profileType, externalProfile.profileUrl);
      if (!isValidUrl) {
        errors.profileUrl = `URL invalide pour ${externalProfile.profileType}`;
      }
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  validateImageFile(file) {
    const errors = {};
    const maxSize = 5 * 1024 * 1024; // 5MB
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

    if (!file) {
      errors.file = 'Aucun fichier sélectionné';
      return { isValid: false, errors };
    }

    if (!allowedTypes.includes(file.type)) {
      errors.file = 'Type de fichier non supporté. Utilisez JPG, PNG, GIF ou WebP';
    }
    if (file.size > maxSize) {
      errors.file = 'Fichier trop volumineux. Taille maximum : 5MB';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  // ========== Helpers ==========

  isValidEmail(email) {
    const emailRegex = /^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    return emailRegex.test(email);
  },

  isValidPhoneNumber(phone) {
    const phoneRegex = /^[+]?[0-9\s\-\(\)]{8,15}$/;
    return phoneRegex.test(phone);
  },

  validateProfileUrl(profileType, url) {
    const patterns = {
      ORCID: /^https:\/\/orcid\.org\/\d{4}-\d{4}-\d{4}-\d{3}[0-9X]$/,
      ResearchGate: /^https:\/\/www\.researchgate\.net\/profile\/[\w\-\.]+$/,
      'Google Scholar': /^https:\/\/scholar\.google\.[a-z]{2,3}\/citations\?user=[\w\-_]+$/,
      HAL: /^https:\/\/hal\.[\w\-\.]+\/search\/index\/\?q=.*$/,
      LinkedIn: /^https:\/\/www\.linkedin\.com\/in\/[\w\-]+\/?$/,
      Academia: /^https:\/\/[\w\-\.]+\.academia\.edu\/[\w\-\.]+$/
    };
    const pattern = patterns[profileType];
    return pattern ? pattern.test(url) : true;
  },

  // ========== Error handling ==========

  handleError(error) {
    if (error.response) {
      const { status, data } = error.response;
      switch (status) {
        case 400: return new Error(data.message || 'Données invalides');
        case 401: return new Error('Session expirée. Veuillez vous reconnecter.');
        case 403: return new Error('Accès refusé');
        case 404: return new Error('Ressource non trouvée');
        case 413: return new Error('Fichier trop volumineux');
        case 422: return new Error(data.message || 'Erreur de validation');
        case 500: return new Error('Erreur serveur. Veuillez réessayer plus tard.');
        default: return new Error(data.message || `Erreur ${status}`);
      }
    } else if (error.request) {
      return new Error('Pas de réponse du serveur. Vérifiez votre connexion.');
    } else {
      return new Error(error.message || 'Erreur inconnue');
    }
  },

  // ========== UI Helpers ==========

  getExternalProfileColor(profileType) {
    const colorMap = {
      ORCID: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
      ResearchGate: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
      'Google Scholar': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
      HAL: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
      LinkedIn: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
      Academia: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300'
    };
    return colorMap[profileType] || 'bg-gray-100 text-gray-700 dark:bg-gray-800/40 dark:text-gray-300';
  },

  formatProfileStats(stats) {
    if (!stats) return null;
    return {
      ...stats,
      completenessPercentage: Math.round(stats.profileCompleteness || 0),
      completenessLevel: profileApi.getCompletenessLevel(stats.profileCompleteness || 0)
    };
  },

  getCompletenessLevel(percentage) {
    if (percentage >= 90) return { level: 'Excellent', color: 'text-green-600' };
    if (percentage >= 70) return { level: 'Bon', color: 'text-blue-600' };
    if (percentage >= 50) return { level: 'Moyen', color: 'text-yellow-600' };
    return { level: 'Incomplet', color: 'text-red-600' };
  },

  // ========== Notifications (exemples) ==========

  showSuccess(message) { console.log('Success:', message); },
  showError(message) { console.error('Error:', message); },
  showInfo(message) { console.info('Info:', message); }
};

export default profileApi;

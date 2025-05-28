// src/services/api/siteSettingsApi.js
import axiosInstance from './axios';

const siteSettingsApi = {
  // ========================================
  // 🎯 FONCTIONNALITÉS DE BASE
  // ========================================

  /**
   * Récupérer les paramètres du site d'un utilisateur
   */
  getSiteSettings: async (userId) => {
    try {
      const response = await axiosInstance.get(`/users/${userId}/site-settings`);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la récupération des paramètres du site:', error);
      return { 
        success: false, 
        error: error.response?.data || error.message,
        status: error.response?.status 
      };
    }
  },

  /**
   * Mettre à jour les paramètres du site d'un utilisateur
   */
  updateSiteSettings: async (userId, settings) => {
    try {
      const response = await axiosInstance.put(`/users/${userId}/site-settings`, settings);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la mise à jour des paramètres du site:', error);
      return { 
        success: false, 
        error: error.response?.data || error.message,
        status: error.response?.status 
      };
    }
  },
  
  /**
   * Réinitialiser les paramètres du site avec un thème par défaut
   */
  resetSiteSettings: async (userId, themeId) => {
    try {
      const response = await axiosInstance.post(`/users/${userId}/reset-theme`, { themeId });
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la réinitialisation du thème:', error);
      return { 
        success: false, 
        error: error.response?.data || error.message,
        status: error.response?.status 
      };
    }
  },
  
  /**
   * Prévisualiser le site
   */
  previewSite: async (userId) => {
    try {
      const response = await axiosInstance.get(`/users/${userId}/preview`);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la prévisualisation du site:', error);
      return { 
        success: false, 
        error: error.response?.data || error.message,
        status: error.response?.status 
      };
    }
  },

  /**
   * Publier le site d'un utilisateur
   */
  publishSite: async (userId) => {
    try {
      const response = await axiosInstance.post(`/users/${userId}/site-settings/publish`);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la publication du site:', error);
      return { 
        success: false, 
        error: error.response?.data || error.message,
        status: error.response?.status 
      };
    }
  },

  /**
   * Récupérer tous les templates disponibles
   */
  getTemplates: async () => {
    try {
      const response = await axiosInstance.get('/website/templates');
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la récupération des templates:', error);
      return { 
        success: false, 
        error: error.response?.data || error.message,
        status: error.response?.status 
      };
    }
  },

  // ========================================
  // 🤖 FONCTIONNALITÉS IA AVANCÉES
  // ========================================

  /**
   * Générer automatiquement un site web complet avec IA
   */
  generateCompleteWebsite: async (userId, options = {}) => {
    try {
      const { template = 'academic', enhanceWithAI = true } = options;
      
      const response = await axiosInstance.post(
        `/users/${userId}/generate-complete-website`,
        null,
        {
          params: {
            template,
            enhanceWithAI
          }
        }
      );
      
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la génération complète du site:', error);
      return { 
        success: false, 
        error: error.response?.data || error.message,
        status: error.response?.status 
      };
    }
  },

  /**
   * Régénérer une section spécifique avec l'IA
   */
  regenerateSection: async (userId, sectionType) => {
    try {
      const response = await axiosInstance.post(`/users/${userId}/regenerate-section/${sectionType}`);
      return { success: true, data: response.data };
    } catch (error) {
      console.error(`Erreur lors de la régénération de la section ${sectionType}:`, error);
      return { 
        success: false, 
        error: error.response?.data || error.message,
        status: error.response?.status 
      };
    }
  },

  /**
   * Prévisualiser le contenu généré par IA avant sauvegarde
   */
  previewAIContent: async (userId, sectionType) => {
    try {
      const response = await axiosInstance.post(`/users/${userId}/preview-ai-content/${sectionType}`);
      return { success: true, data: response.data };
    } catch (error) {
      console.error(`Erreur lors de la prévisualisation IA pour ${sectionType}:`, error);
      return { 
        success: false, 
        error: error.response?.data || error.message,
        status: error.response?.status 
      };
    }
  },

  // ========================================
  // 🛠️ FONCTIONS UTILITAIRES
  // ========================================

  /**
   * Sauvegarder et publier en une seule action
   */
  saveAndPublish: async (userId, settings) => {
    try {
      // D'abord sauvegarder
      const saveResult = await siteSettingsApi.updateSiteSettings(userId, settings);
      if (!saveResult.success) {
        return saveResult;
      }

      // Puis publier
      const publishResult = await siteSettingsApi.publishSite(userId);
      return publishResult;
    } catch (error) {
      console.error('Erreur lors de la sauvegarde et publication:', error);
      return { 
        success: false, 
        error: 'Erreur lors de la sauvegarde et publication',
        details: error.message 
      };
    }
  },

  /**
   * Génération IA avec template spécifique
   */
  generateWithTemplate: async (userId, templateCode, enhanceWithAI = true) => {
    try {
      const result = await siteSettingsApi.generateCompleteWebsite(userId, {
        template: templateCode,
        enhanceWithAI
      });
      return result;
    } catch (error) {
      console.error('Erreur lors de la génération avec template:', error);
      return { 
        success: false, 
        error: error.message 
      };
    }
  },

  /**
   * Régénérer plusieurs sections en parallèle
   */
  regenerateMultipleSections: async (userId, sectionTypes) => {
    try {
      const promises = sectionTypes.map(sectionType => 
        siteSettingsApi.regenerateSection(userId, sectionType)
      );
      
      const results = await Promise.allSettled(promises);
      
      const successes = results.filter(result => 
        result.status === 'fulfilled' && result.value.success
      );
      
      const failures = results.filter(result => 
        result.status === 'rejected' || !result.value?.success
      );

      return {
        success: failures.length === 0,
        data: {
          successful: successes.length,
          failed: failures.length,
          total: sectionTypes.length,
          details: results
        }
      };
    } catch (error) {
      console.error('Erreur lors de la régénération multiple:', error);
      return { 
        success: false, 
        error: error.message 
      };
    }
  },

  /**
   * Vérifier le statut de génération (pour les longues opérations)
   */
  checkGenerationStatus: async (userId) => {
    try {
      // Cette fonctionnalité pourrait être ajoutée au backend pour suivre les tâches longues
      const response = await axiosInstance.get(`/users/${userId}/generation-status`);
      return { success: true, data: response.data };
    } catch (error) {
      // Si l'endpoint n'existe pas encore, retourner un statut par défaut
      if (error.response?.status === 404) {
        return { 
          success: true, 
          data: { status: 'completed', message: 'Aucune génération en cours' } 
        };
      }
      
      console.error('Erreur lors de la vérification du statut:', error);
      return { 
        success: false, 
        error: error.response?.data || error.message 
      };
    }
  },

  // ========================================
  // 📊 VALIDATION ET HELPERS
  // ========================================

  /**
   * Valider les paramètres de site avant sauvegarde
   */
  validateSiteSettings: (settings) => {
    const errors = [];

    if (!settings.siteTitle || settings.siteTitle.trim().length < 3) {
      errors.push('Le titre du site doit contenir au moins 3 caractères');
    }

    if (!settings.siteDescription || settings.siteDescription.trim().length < 10) {
      errors.push('La description du site doit contenir au moins 10 caractères');
    }

    if (!settings.template) {
      errors.push('Un template doit être sélectionné');
    }

    if (settings.sections && settings.sections.length === 0) {
      errors.push('Au moins une section doit être présente');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  },

  /**
   * Formater les données de site pour l'affichage
   */
  formatSiteData: (siteData) => {
    if (!siteData) return null;

    return {
      ...siteData,
      formattedTitle: siteData.siteTitle || 'Site sans titre',
      formattedDescription: siteData.siteDescription || 'Aucune description',
      sectionCount: siteData.sections?.length || 0,
      isPublished: siteData.publishedUrl ? true : false,
      lastUpdated: siteData.lastUpdatedAt ? new Date(siteData.lastUpdatedAt).toLocaleDateString('fr-FR') : 'Jamais',
      templateName: siteData.template || 'Aucun template'
    };
  }
};

export default siteSettingsApi;
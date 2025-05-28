// src/services/api/publicationApi.js
import axiosInstance from './axios';

const publicationApi = {
  // ==================== ENDPOINTS EXISTANTS ====================

  // Récupérer toutes les publications d'un utilisateur
  getUserPublications: async (userId) => {
    try {
      const response = await axiosInstance.get(`/publications/users/${userId}/publications`);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la récupération des publications:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Récupérer une publication par ID
  getPublicationById: async (id) => {
    try {
      const response = await axiosInstance.get(`/publications/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      console.error(`Erreur lors de la récupération de la publication ${id}:`, error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Créer une nouvelle publication
  createPublication: async (publicationData) => {
    try {
      const response = await axiosInstance.post('/publications', publicationData);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la création de la publication:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Mettre à jour une publication
  updatePublication: async (id, publicationData) => {
    try {
      const response = await axiosInstance.put(`/publications/${id}`, publicationData);
      return { success: true, data: response.data };
    } catch (error) {
      console.error(`Erreur lors de la mise à jour de la publication ${id}:`, error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Supprimer une publication
  deletePublication: async (id) => {
    try {
      await axiosInstance.delete(`/publications/${id}`);
      return { success: true };
    } catch (error) {
      console.error(`Erreur lors de la suppression de la publication ${id}:`, error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Générer un résumé IA pour une publication
  generateSummary: async (id) => {
    try {
      const response = await axiosInstance.post(`/publications/${id}/generate-summary`);
      return { success: true, data: response.data };
    } catch (error) {
      console.error(`Erreur lors de la génération du résumé pour la publication ${id}:`, error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Sauvegarder un résumé modifié
  saveSummary: async (id, summary) => {
    try {
      const response = await axiosInstance.post(`/publications/${id}/save-summary`, { summary });
      return { success: true, data: response.data };
    } catch (error) {
      console.error(`Erreur lors de la sauvegarde du résumé pour la publication ${id}:`, error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // ==================== NOUVEAUX ENDPOINTS D'IMPORT ====================

  /**
   * Import sécurisé depuis ORCID configuré dans le profil utilisateur
   * Retourne un ImportResponse avec statistiques détaillées
   */
  importFromORCIDProfile: async () => {
    try {
      const response = await axiosInstance.post('/publications/import-from-orcid-profile');
      return { 
        success: true, 
        data: response.data,
        // Données spécifiques à ImportResponse
        totalFound: response.data.totalFound || 0,
        totalImported: response.data.totalImported || 0,
        totalSkipped: response.data.totalSkipped || 0,
        publications: response.data.publications || []
      };
    } catch (error) {
      console.error('Erreur lors de l\'import ORCID depuis le profil:', error);
      
      // Gestion des erreurs spécifiques
      const errorData = error.response?.data;
      if (errorData?.error === 'ORCID_NOT_CONFIGURED') {
        return { 
          success: false, 
          error: errorData,
          needsConfiguration: true,
          action: 'configure_orcid'
        };
      }
      
      return { 
        success: false, 
        error: errorData || error.message 
      };
    }
  },

  /**
   * Import ponctuel depuis HAL, DOI, ArXiv, etc.
   * ORCID redirigé automatiquement vers l'import sécurisé
   */
  importPublication: async (source, identifier) => {
    try {
      const response = await axiosInstance.post('/publications/import', { 
        source, 
        identifier 
      });
      return { 
        success: true, 
        data: response.data,
        // Support ImportResponse si retourné
        totalFound: response.data.totalFound || 1,
        totalImported: response.data.totalImported || 1,
        publications: response.data.publications || [response.data]
      };
    } catch (error) {
      console.error('Erreur lors de l\'import de la publication:', error);
      
      const errorData = error.response?.data;
      
      // Gestion de la redirection ORCID
      if (errorData?.error === 'ORCID_IMPORT_NOT_ALLOWED') {
        return { 
          success: false, 
          error: errorData,
          shouldUseProfileImport: true,
          action: 'use_profile_import'
        };
      }
      
      return { 
        success: false, 
        error: errorData || error.message 
      };
    }
  },

  /**
   * Vérifier le statut des profils externes de l'utilisateur
   * Indique quels imports sont disponibles
   */
  getImportStatus: async () => {
    try {
      const response = await axiosInstance.get('/publications/import-status');
      return { 
        success: true, 
        data: response.data,
        // Accès facile aux données importantes
        canImportORCID: response.data?.orcid?.canImport || false,
        hasORCIDConfigured: response.data?.orcid?.configured || false,
        orcidId: response.data?.orcid?.id || null,
        availableSources: response.data?.availableSources || [],
        action: response.data?.action || null
      };
    } catch (error) {
      console.error('Erreur lors de la vérification du statut d\'import:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // ==================== MÉTHODES UTILITAIRES ====================

  /**
   * Wrapper pour simplifier l'import selon la source
   * Gère automatiquement la redirection ORCID
   */
  smartImport: async (source, identifier = null) => {
    // Pour ORCID, utiliser l'import sécurisé
    if (source.toLowerCase() === 'orcid') {
      return await publicationApi.importFromORCIDProfile();
    }
    
    // Pour les autres sources, import ponctuel
    if (!identifier) {
      return { 
        success: false, 
        error: 'Identifiant requis pour l\'import depuis ' + source 
      };
    }
    
    return await publicationApi.importPublication(source, identifier);
  },

  /**
   * Vérifier si l'utilisateur peut importer depuis ORCID
   */
  canImportFromORCID: async () => {
    const status = await publicationApi.getImportStatus();
    return status.success && status.canImportORCID;
  },

  /**
   * Obtenir la liste des sources d'import disponibles
   */
  getAvailableImportSources: async () => {
    const status = await publicationApi.getImportStatus();
    if (!status.success) {
      return { success: false, error: status.error };
    }
    
    const sources = [...(status.availableSources || [])];
    
    // Ajouter ORCID si configuré
    if (status.canImportORCID) {
      sources.unshift('ORCID');
    }
    
    return { 
      success: true, 
      data: sources,
      hasORCID: status.canImportORCID,
      needsORCIDConfig: !status.hasORCIDConfigured
    };
  },

  // ==================== GESTION D'ERREURS SPÉCIALISÉE ====================

  /**
   * Analyser une erreur d'import et retourner une action recommandée
   */
  analyzeImportError: (error) => {
    if (!error || typeof error !== 'object') {
      return { action: 'retry', message: 'Erreur inconnue' };
    }

    switch (error.error) {
      case 'ORCID_NOT_CONFIGURED':
        return {
          action: 'configure_orcid',
          message: 'Configurez votre ORCID ID dans votre profil',
          redirectTo: '/profile'
        };
      
      case 'ORCID_IMPORT_NOT_ALLOWED':
        return {
          action: 'use_profile_import',
          message: 'Utilisez l\'import ORCID sécurisé',
          method: 'importFromORCIDProfile'
        };
      
      case 'Publication non trouvée':
        return {
          action: 'check_identifier',
          message: 'Vérifiez l\'identifiant de la publication'
        };
      
      default:
        return {
          action: 'contact_support',
          message: error.message || 'Erreur lors de l\'import'
        };
    }
  },

  // ==================== MÉTHODES DE STATISTIQUES ====================

  /**
   * Obtenir un résumé des imports de l'utilisateur
   */
  getImportSummary: async (userId) => {
    try {
      const publications = await publicationApi.getUserPublications(userId);
      if (!publications.success) {
        return publications;
      }

      const pubs = publications.data;
      const summary = {
        total: pubs.length,
        bySource: {},
        withAI: pubs.filter(p => p.aiGeneratedSummary).length,
        validated: pubs.filter(p => p.validated).length,
        recent: pubs.filter(p => {
          const pubDate = new Date(p.publicationDate);
          const threeYearsAgo = new Date();
          threeYearsAgo.setFullYear(threeYearsAgo.getFullYear() - 3);
          return pubDate >= threeYearsAgo;
        }).length
      };

      // Compter par source
      pubs.forEach(pub => {
        const source = pub.externalSource || 'MANUAL';
        summary.bySource[source] = (summary.bySource[source] || 0) + 1;
      });

      return { success: true, data: summary };
    } catch (error) {
      console.error('Erreur lors du calcul du résumé d\'import:', error);
      return { success: false, error: error.message };
    }
  }
};

export default publicationApi;
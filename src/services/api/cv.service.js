// src/services/api/cvApi.js
import axiosInstance from './axios';

const cvApi = {
  // Récupérer le CV d'un utilisateur
  getUserCV: async () => {
    try {
      const response = await axiosInstance.get('/cv');
      console.log('CV récupéré:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la récupération du CV:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Créer un nouveau CV
  createCV: async (cvData) => {
    try {
      const response = await axiosInstance.post('/cv', cvData);
      console.log('CV créé:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la création du CV:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Mettre à jour un CV
  updateCV: async (id, cvData) => {
    try {
      const response = await axiosInstance.put(`/cv/${id}`, cvData);
      console.log('CV mis à jour:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la mise à jour du CV:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Supprimer un CV
  deleteCV: async (id) => {
    try {
      const response = await axiosInstance.delete(`/cv/${id}`);
      console.log('CV supprimé:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la suppression du CV:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // ==================== SECTIONS DU CV ====================

  // === EDUCATIONS ===
  addEducation: async (cvId, educationData) => {
    try {
      const response = await axiosInstance.post(`/cv/${cvId}/education`, educationData);
      console.log('Formation ajoutée:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de l\'ajout de la formation:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  updateEducation: async (cvId, educationId, educationData) => {
    try {
      const response = await axiosInstance.put(`/cv/${cvId}/education/${educationId}`, educationData);
      console.log('Formation mise à jour:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la formation:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  deleteEducation: async (cvId, educationId) => {
    try {
      const response = await axiosInstance.delete(`/cv/${cvId}/education/${educationId}`);
      console.log('Formation supprimée:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la suppression de la formation:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // === EXPERIENCES ===
  addExperience: async (cvId, experienceData) => {
    try {
      const response = await axiosInstance.post(`/cv/${cvId}/experience`, experienceData);
      console.log('Expérience ajoutée:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de l\'ajout de l\'expérience:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  updateExperience: async (cvId, experienceId, experienceData) => {
    try {
      const response = await axiosInstance.put(`/cv/${cvId}/experience/${experienceId}`, experienceData);
      console.log('Expérience mise à jour:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la mise à jour de l\'expérience:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  deleteExperience: async (cvId, experienceId) => {
    try {
      const response = await axiosInstance.delete(`/cv/${cvId}/experience/${experienceId}`);
      console.log('Expérience supprimée:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la suppression de l\'expérience:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // === SKILLS ===
  addSkill: async (cvId, skillData) => {
    try {
      const response = await axiosInstance.post(`/cv/${cvId}/skill`, skillData);
      console.log('Compétence ajoutée:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de l\'ajout de la compétence:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  updateSkill: async (cvId, skillId, skillData) => {
    try {
      const response = await axiosInstance.put(`/cv/${cvId}/skill/${skillId}`, skillData);
      console.log('Compétence mise à jour:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la compétence:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  deleteSkill: async (cvId, skillId) => {
    try {
      const response = await axiosInstance.delete(`/cv/${cvId}/skill/${skillId}`);
      console.log('Compétence supprimée:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la suppression de la compétence:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // === LANGUAGES ===
  addLanguage: async (cvId, languageData) => {
    try {
      const response = await axiosInstance.post(`/cv/${cvId}/language`, languageData);
      console.log('Langue ajoutée:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de l\'ajout de la langue:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  updateLanguage: async (cvId, languageId, languageData) => {
    try {
      const response = await axiosInstance.put(`/cv/${cvId}/language/${languageId}`, languageData);
      console.log('Langue mise à jour:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la langue:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  deleteLanguage: async (cvId, languageId) => {
    try {
      const response = await axiosInstance.delete(`/cv/${cvId}/language/${languageId}`);
      console.log('Langue supprimée:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la suppression de la langue:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // ==================== IMPORT/EXPORT ====================

  // Importer depuis une source externe (HAL, ORCID, ResearchGate)
  importFromExternalSource: async (source, identifier) => {
    try {
      const response = await axiosInstance.post('/cv/import', null, {
        params: { source, identifier }
      });
      console.log('Import réussi:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de l\'import:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Exporter le CV vers différents formats
  exportCV: async (id, format = 'pdf') => {
    try {
      const response = await axiosInstance.get(`/cv/${id}/export`, {
        params: { format },
        responseType: 'blob'
      });
      
      // Télécharger le fichier
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `cv.${format.toLowerCase()}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      console.log('Export réussi');
      return { success: true, message: 'CV exporté avec succès' };
    } catch (error) {
      console.error('Erreur lors de l\'export:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // ==================== IA FEATURES ====================

  // Générer un résumé automatique
  generateSummary: async (id) => {
    try {
      const response = await axiosInstance.post(`/cv/${id}/generate-summary`);
      console.log('Résumé généré:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la génération du résumé:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Améliorer le contenu avec l'IA
  enhanceContent: async (id, section, content) => {
    try {
      const response = await axiosInstance.post(`/cv/${id}/enhance`, {
        section,
        content
      });
      console.log('Contenu amélioré:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de l\'amélioration du contenu:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Obtenir des suggestions d'amélioration
  getSuggestions: async (id) => {
    try {
      const response = await axiosInstance.get(`/cv/${id}/suggestions`);
      console.log('Suggestions obtenues:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de l\'obtention des suggestions:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // ==================== TEMPLATES ====================

  // Récupérer les templates disponibles
  getTemplates: async () => {
    try {
      const response = await axiosInstance.get('/cv/templates');
      console.log('Templates récupérés:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la récupération des templates:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // Appliquer un template au CV
  applyTemplate: async (cvId, templateId) => {
    try {
      const response = await axiosInstance.post(`/cv/${cvId}/apply-template/${templateId}`);
      console.log('Template appliqué:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de l\'application du template:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  },

  // ==================== VALIDATION ====================

  // Valider le CV
  validateCV: async (id) => {
    try {
      const response = await axiosInstance.get(`/cv/${id}/validate`);
      console.log('CV validé:', response);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur lors de la validation du CV:', error);
      return { success: false, error: error.response?.data || error.message };
    }
  }
};

export default cvApi;
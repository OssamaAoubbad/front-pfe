// src/hooks/useSiteBuilder.js
import { useState, useEffect, useCallback } from 'react';
import siteSettingsApi from '../services/api/site.service';

const useSiteBuilder = (userId) => {
  // États principaux
  const [siteSettings, setSiteSettings] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // États pour les fonctionnalités IA
  const [aiGenerating, setAiGenerating] = useState(false);
  const [regeneratingSection, setRegeneratingSection] = useState(null);
  const [previewingSection, setPreviewingSection] = useState(null);

  // Charger les données initiales
  useEffect(() => {
    if (userId) {
      loadInitialData();
    }
  }, [userId]);

  /**
   * Charger les données initiales (paramètres + templates)
   */
  const loadInitialData = async () => {
    setLoading(true);
    setError(null);

    try {
      // Charger en parallèle les paramètres et templates
      const [settingsResult, templatesResult] = await Promise.all([
        siteSettingsApi.getSiteSettings(userId),
        siteSettingsApi.getTemplates()
      ]);

      if (settingsResult.success) {
        setSiteSettings(settingsResult.data);
      } else {
        setError('Erreur lors du chargement des paramètres: ' + settingsResult.error);
      }

      if (templatesResult.success) {
        setTemplates(templatesResult.data);
      } else {
        console.warn('Erreur lors du chargement des templates:', templatesResult.error);
        setTemplates([]); // Continuer même si les templates ne chargent pas
      }

    } catch (err) {
      setError('Erreur lors du chargement des données: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Sauvegarder les paramètres du site
   */
  const saveSiteSettings = useCallback(async (newSettings = null) => {
    const settingsToSave = newSettings || siteSettings;
    
    if (!settingsToSave) {
      setError('Aucun paramètre à sauvegarder');
      return { success: false };
    }

    // Validation côté client
    const validation = siteSettingsApi.validateSiteSettings(settingsToSave);
    if (!validation.isValid) {
      setError('Erreurs de validation: ' + validation.errors.join(', '));
      return { success: false, errors: validation.errors };
    }

    setSaving(true);
    setError(null);

    try {
      const result = await siteSettingsApi.updateSiteSettings(userId, settingsToSave);
      
      if (result.success) {
        setSiteSettings(result.data);
        setHasUnsavedChanges(false);
        setSuccess('Paramètres sauvegardés avec succès !');
        
        // Effacer le message de succès après 3 secondes
        setTimeout(() => setSuccess(null), 3000);
        
        return { success: true, data: result.data };
      } else {
        setError('Erreur lors de la sauvegarde: ' + result.error);
        return { success: false, error: result.error };
      }
    } catch (err) {
      const errorMsg = 'Erreur lors de la sauvegarde: ' + err.message;
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setSaving(false);
    }
  }, [userId, siteSettings]);

  /**
   * Publier le site
   */
  const publishSite = useCallback(async () => {
    if (hasUnsavedChanges) {
      const saveResult = await saveSiteSettings();
      if (!saveResult.success) {
        return saveResult;
      }
    }

    setPublishing(true);
    setError(null);

    try {
      const result = await siteSettingsApi.publishSite(userId);
      
      if (result.success) {
        setSuccess(`Site publié avec succès ! URL: ${result.data.url}`);
        
        // Mettre à jour les paramètres locaux avec l'URL de publication
        setSiteSettings(prev => ({
          ...prev,
          publishedUrl: result.data.url,
          lastPublishedDate: new Date().toISOString()
        }));
        
        setTimeout(() => setSuccess(null), 5000);
        return { success: true, data: result.data };
      } else {
        setError('Erreur lors de la publication: ' + result.error);
        return { success: false, error: result.error };
      }
    } catch (err) {
      const errorMsg = 'Erreur lors de la publication: ' + err.message;
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setPublishing(false);
    }
  }, [userId, hasUnsavedChanges, saveSiteSettings]);

  /**
   * Générer un site complet avec IA
   */
  const generateCompleteWebsite = useCallback(async (options = {}) => {
    setGenerating(true);
    setAiGenerating(true);
    setError(null);

    try {
      const result = await siteSettingsApi.generateCompleteWebsite(userId, options);
      
      if (result.success) {
        setSiteSettings(result.data);
        setHasUnsavedChanges(false);
        setSuccess('Site généré avec succès par l\'IA !');
        setTimeout(() => setSuccess(null), 5000);
        return { success: true, data: result.data };
      } else {
        setError('Erreur lors de la génération IA: ' + result.error);
        return { success: false, error: result.error };
      }
    } catch (err) {
      const errorMsg = 'Erreur lors de la génération IA: ' + err.message;
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setGenerating(false);
      setAiGenerating(false);
    }
  }, [userId]);

  /**
   * Régénérer une section spécifique
   */
  const regenerateSection = useCallback(async (sectionType) => {
    setRegeneratingSection(sectionType);
    setError(null);

    try {
      const result = await siteSettingsApi.regenerateSection(userId, sectionType);
      
      if (result.success) {
        setSiteSettings(result.data);
        setHasUnsavedChanges(true);
        setSuccess(`Section "${sectionType}" régénérée avec succès !`);
        setTimeout(() => setSuccess(null), 3000);
        return { success: true, data: result.data };
      } else {
        setError(`Erreur lors de la régénération de "${sectionType}": ` + result.error);
        return { success: false, error: result.error };
      }
    } catch (err) {
      const errorMsg = `Erreur lors de la régénération de "${sectionType}": ` + err.message;
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setRegeneratingSection(null);
    }
  }, [userId]);

  /**
   * Prévisualiser le contenu IA d'une section
   */
  const previewAIContent = useCallback(async (sectionType) => {
    setPreviewingSection(sectionType);
    setError(null);

    try {
      const result = await siteSettingsApi.previewAIContent(userId, sectionType);
      
      if (result.success) {
        return { success: true, content: result.data.content };
      } else {
        setError(`Erreur lors de la prévisualisation de "${sectionType}": ` + result.error);
        return { success: false, error: result.error };
      }
    } catch (err) {
      const errorMsg = `Erreur lors de la prévisualisation de "${sectionType}": ` + err.message;
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setPreviewingSection(null);
    }
  }, [userId]);

  /**
   * Mettre à jour les paramètres localement (sans sauvegarder)
   */
  const updateLocalSettings = useCallback((newSettings) => {
    setSiteSettings(prev => ({
      ...prev,
      ...newSettings
    }));
    setHasUnsavedChanges(true);
  }, []);

  /**
   * Réinitialiser avec un template
   */
  const resetWithTemplate = useCallback(async (templateId) => {
    setLoading(true);
    setError(null);

    try {
      const result = await siteSettingsApi.resetSiteSettings(userId, templateId);
      
      if (result.success) {
        setSiteSettings(result.data);
        setHasUnsavedChanges(false);
        setSuccess('Template appliqué avec succès !');
        setTimeout(() => setSuccess(null), 3000);
        return { success: true, data: result.data };
      } else {
        setError('Erreur lors de l\'application du template: ' + result.error);
        return { success: false, error: result.error };
      }
    } catch (err) {
      const errorMsg = 'Erreur lors de l\'application du template: ' + err.message;
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  }, [userId]);

  /**
   * Obtenir l'URL de prévisualisation
   */
  const getPreviewUrl = useCallback(async () => {
    try {
      const result = await siteSettingsApi.previewSite(userId);
      return result.success ? result.data.url : null;
    } catch (err) {
      console.error('Erreur lors de la récupération de l\'URL de prévisualisation:', err);
      return null;
    }
  }, [userId]);

  /**
   * Effacer les messages d'erreur et de succès
   */
  const clearMessages = useCallback(() => {
    setError(null);
    setSuccess(null);
  }, []);

  // Données formatées pour l'affichage
  const formattedSiteData = siteSettings ? siteSettingsApi.formatSiteData(siteSettings) : null;

  return {
    // États principaux
    siteSettings,
    templates,
    formattedSiteData,
    
    // États de chargement
    loading,
    saving,
    publishing,
    generating,
    aiGenerating,
    regeneratingSection,
    previewingSection,
    
    // États de feedback
    error,
    success,
    hasUnsavedChanges,
    
    // Actions principales
    saveSiteSettings,
    publishSite,
    updateLocalSettings,
    resetWithTemplate,
    
    // Actions IA
    generateCompleteWebsite,
    regenerateSection,
    previewAIContent,
    
    // Actions utilitaires
    getPreviewUrl,
    clearMessages,
    reload: loadInitialData
  };
};

export default useSiteBuilder;
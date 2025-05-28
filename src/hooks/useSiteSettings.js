import { useState, useEffect, useCallback } from 'react';
import siteService from '../services/api/site.service';
import siteSettingsApi from '../services/api/site.service';

const defaultSettings = {
  theme: 'academic',
  colors: {
    primary: '#3B82F6',
    secondary: '#10B981',
    background: '#F9FAFB',
    text: '#1F2937',
    accent: '#8B5CF6'
  },
  typography: {
    headingFont: 'font-serif',
    bodyFont: 'font-sans',
    headingWeight: 'font-bold',
    bodySize: 'text-base'
  },
  layout: {
    containerWidth: 'max-w-6xl',
    headerStyle: 'sticky',
    footerStyle: 'simple',
    navigationPosition: 'top'
  },
  sections: [
    {
      id: 1,
      type: 'hero',
      title: 'Section Hero',
      content: {
        title: 'Prof. Nom Prénom',
        subtitle: 'Département Informatique, Université Cadi Ayyad',
        description: 'Spécialiste en intelligence artificielle et informatique théorique',
        buttonText: 'Voir mes publications',
        buttonLink: '#publications'
      },
      order: 1,
      visible: true
    },
    {
      id: 2,
      type: 'about',
      title: 'À propos',
      content: {
        bio: 'Court résumé biographique et intérêts de recherche...',
        image: null,
        contactInfo: {
          email: 'utilisateur@example.com',
          office: 'Bâtiment A, Bureau 123',
          phone: '+212 XXX XXX XXX'
        }
      },
      order: 2,
      visible: true
    },
    {
      id: 3,
      type: 'publications',
      title: 'Publications',
      content: {
        displayMode: 'list',
        groupBy: 'year',
        maxItems: 10,
        showAbstract: false
      },
      order: 3,
      visible: true
    }
  ],
  siteTitle: 'Site Académique',
  siteDescription: 'Page personnelle d\'un enseignant-chercheur'
};

export default function useSiteSettings() {
  const [settings, setSettings] = useState(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState('');
  
  // Récupérer l'ID utilisateur du stockage local
  const userId = JSON.parse(localStorage.getItem('user') || '{}').id;

  // Charger les paramètres lors de l'initialisation
  useEffect(() => {
    const fetchSettings = async () => {
      if (!userId) {
        setError('Utilisateur non identifié');
        setLoading(false);
        return;
      }
      
      try {
        setLoading(true);
        const response = await siteSettingsApi.getSiteSettings(userId);
        
        if (response.data) {
          setSettings(response.data);
        }
      } catch (err) {
        console.error('Erreur lors du chargement des paramètres:', err);
        setError('Impossible de charger vos paramètres. Affichage des valeurs par défaut.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchSettings();
  }, [userId]);
  
  // Mettre à jour les paramètres localement
  const updateSettings = useCallback((newValues) => {
    setSettings(prevSettings => ({
      ...prevSettings,
      ...newValues
    }));
  }, []);
  
  // Sauvegarder les paramètres sur le serveur
  const saveSettings = useCallback(async () => {
    if (!userId) {
      setError('Utilisateur non identifié');
      return;
    }
    
    try {
      setIsSaving(true);
      await siteSettingsApi.updateSiteSettings(userId, settings);
      setSaveSuccess('Modifications enregistrées avec succès !');
      
      // Effacer le message de succès après 5 secondes
      setTimeout(() => setSaveSuccess(''), 5000);
    } catch (err) {
      console.error('Erreur lors de la sauvegarde:', err);
      setError('Erreur lors de l\'enregistrement des modifications.');
    } finally {
      setIsSaving(false);
    }
  }, [userId, settings]);
  
  return {
    settings,
    loading,
    error,
    updateSettings,
    saveSettings,
    isSaving,
    saveSuccess
  };
}
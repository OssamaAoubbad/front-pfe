import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, CircularProgress, Divider, Paper, Button } from '@mui/material';
import axios from 'axios';
import ColorPalette from '../../components/customization/ColorPalette';

// Import des thèmes
import academicTheme from '../../assets/styles/themes/academic';
import minimalTheme from '../../assets/styles/themes/minimal';
import modernTheme from '../../assets/styles/themes/modern';
import classicTheme from '../../assets/styles/themes/classic';
import siteSettingsApi from '../../services/api/site.service';

const themes = {
  academic: academicTheme,
  minimal: minimalTheme,
  modern: modernTheme,
  classic: classicTheme
};

const SiteCustomization = () => {
  // Supposons que user est stocké en localStorage
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const userId = user.id || null;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [websiteSettings, setWebsiteSettings] = useState({
    template: 'academic',
    colors: academicTheme.defaultColors,
    fonts: academicTheme.defaultFonts,
    fontSizes: academicTheme.defaultSizes,
    navigation: [],
    sections: [],
    customCss: '',
    siteTitle: '',
    siteDescription: ''
  });
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState('');

  useEffect(() => {
    if (!userId) {
      setError('Utilisateur non identifié');
      setLoading(false);
      return;
    }

    const fetchSettings = async () => {
      try {
        setLoading(true);
        const res = await siteSettingsApi.getSiteSettings(userId);
        if (res.data) {
          const data = res.data;
          setWebsiteSettings({
            template: data.template || 'academic',
            colors: data.colors || academicTheme.defaultColors,
            fonts: data.fonts || academicTheme.defaultFonts,
            fontSizes: data.fontSizes || academicTheme.defaultSizes,
            navigation: data.navigation || [],
            sections: data.sections || [],
            customCss: data.customCss || '',
            siteTitle: data.siteTitle || '',
            siteDescription: data.siteDescription || ''
          });
        } else {
          // Pas de données : valeurs par défaut
          setWebsiteSettings({
            template: 'academic',
            colors: academicTheme.defaultColors,
            fonts: academicTheme.defaultFonts,
            fontSizes: academicTheme.defaultSizes,
            navigation: [],
            sections: [],
            customCss: '',
            siteTitle: '',
            siteDescription: ''
          });
        }
      } catch (err) {
        console.error(err);
        setError('Impossible de charger les paramètres du site. Affichage avec valeurs par défaut.');
        // Toujours afficher interface avec valeurs par défaut
        setWebsiteSettings({
          template: 'academic',
          colors: academicTheme.defaultColors,
          fonts: academicTheme.defaultFonts,
          fontSizes: academicTheme.defaultSizes,
          navigation: [],
          sections: [],
          customCss: '',
          siteTitle: '',
          siteDescription: ''
        });
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, [userId]);

  const handleSettingsChange = (newSettings) => {
    setWebsiteSettings(newSettings);
  };

  const handleSave = async () => {
    if (!userId) {
      setError('Utilisateur non identifié');
      return;
    }
    try {
      setSaving(true);
      const selectedTheme = themes[websiteSettings.template] || academicTheme;

      const customCss = `
        :root {
          --primary-color: ${websiteSettings.colors.primary};
          --secondary-color: ${websiteSettings.colors.secondary};
          --background-color: ${websiteSettings.colors.background};
          --text-color: ${websiteSettings.colors.text};
          --header-bg-color: ${websiteSettings.colors.headerBg || websiteSettings.colors.background};
          --heading-font: ${websiteSettings.fonts.heading};
          --body-font: ${websiteSettings.fonts.body};
          --heading-size: ${websiteSettings.fontSizes.headingSize}px;
          --body-size: ${websiteSettings.fontSizes.bodySize}px;
        }
        body {
          background-color: var(--background-color);
          color: var(--text-color);
          font-family: var(--body-font);
          font-size: var(--body-size);
        }
        h1,h2,h3,h4,h5,h6 {
          font-family: var(--heading-font);
          color: var(--primary-color);
        }
        .site-header {
          background-color: var(--header-bg-color);
        }
        ${selectedTheme.cssVariables || ''}
        ${websiteSettings.customCss || ''}
      `;

      const dataToSave = {
        userId,
        template: websiteSettings.template,
        colors: websiteSettings.colors,
        fonts: websiteSettings.fonts,
        fontSizes: websiteSettings.fontSizes,
        navigation: websiteSettings.navigation,
        sections: websiteSettings.sections,
        customCss,
        siteTitle: websiteSettings.siteTitle,
        siteDescription: websiteSettings.siteDescription
      };

      await axios.post(`/api/users/${userId}/website`, dataToSave);
      setSavedSuccess('Modifications enregistrées avec succès !');
      setTimeout(() => setSavedSuccess(''), 5000);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Erreur lors de l\'enregistrement.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Container sx={{ mt: 5, textAlign: 'center' }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Chargement...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 6 }}>
      <Typography variant="h4" mb={2}>Personnalisation de votre site web</Typography>

      {error && (
        <Paper sx={{ bgcolor: '#fee', p: 2, mb: 3 }}>
          <Typography color="error">{error}</Typography>
        </Paper>
      )}

      <ColorPalette
        colors={websiteSettings.colors}
        currentTheme={websiteSettings.template}
        onColorsChange={(newColors) => handleSettingsChange({ ...websiteSettings, colors: newColors })}
      />

      <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
        <Button variant="contained" color="primary" onClick={handleSave} disabled={saving}>
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
        {savedSuccess && <Typography color="success.main" sx={{ alignSelf: 'center' }}>{savedSuccess}</Typography>}
      </Box>
    </Container>
  );
};

export default SiteCustomization;

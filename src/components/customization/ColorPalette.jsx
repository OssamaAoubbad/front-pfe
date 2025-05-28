import React, { useState } from 'react';
import {
  Box, Typography, Grid, Paper, Tabs, Tab,
  TextField, InputAdornment, Button, IconButton,
  Popover, Tooltip
} from '@mui/material';
import { SketchPicker } from 'react-color';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import RefreshIcon from '@mui/icons-material/Refresh';
import PaletteIcon from '@mui/icons-material/Palette';
import ViewCozyIcon from '@mui/icons-material/ViewCozy';

import academicTheme from '../../assets/styles/themes/academic';
import minimalTheme from '../../assets/styles/themes/minimal';
import modernTheme from '../../assets/styles/themes/modern';
import classicTheme from '../../assets/styles/themes/classic';

const themes = {
  academic: academicTheme,
  minimal: minimalTheme,
  modern: modernTheme,
  classic: classicTheme
};

const ColorPalette = ({ colors = {}, onColorsChange, currentTheme = 'academic' }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [colorPickerAnchor, setColorPickerAnchor] = useState(null);
  const [currentColorKey, setCurrentColorKey] = useState(null);


 const defaultColors = themes[currentTheme]?.defaultColors ?? academicTheme.defaultColors ?? {
  primary: '#1976d2',
  secondary: '#dc004e',
  background: '#fff',
  text: '#000',
  headerBg: '#eee',
};

const mergedColors = {
  ...defaultColors,
  ...colors,
  headerBg: colors?.headerBg ?? defaultColors.headerBg ?? defaultColors.background
};


  const handleTabChange = (_, newValue) => setActiveTab(newValue);

  const handleColorClick = (event, key) => {
    setCurrentColorKey(key);
    setColorPickerAnchor(event.currentTarget);
  };

  const handleCloseColorPicker = () => {
    setColorPickerAnchor(null);
    setCurrentColorKey(null);
  };

  const handleColorChange = (color) => {
    if (!currentColorKey) return;
    onColorsChange({ ...mergedColors, [currentColorKey]: color.hex });
  };

  const handleInputChange = (key, val) => {
    if (val.startsWith('#') && (val.length === 4 || val.length === 7)) {
      onColorsChange({ ...mergedColors, [key]: val });
    }
  };

  const resetColors = () => {
    onColorsChange({ ...defaultColors });
  };

  const colorPickerOpen = Boolean(colorPickerAnchor);

  const colorGroups = [
    {
      title: "Couleurs principales",
      description: "Identité visuelle principale",
      colors: [
        { key: 'primary', label: 'Couleur principale', description: 'Pour boutons, en-têtes' },
        { key: 'secondary', label: 'Couleur secondaire', description: 'Pour accents secondaires' }
      ]
    },
    {
      title: "Couleurs de fond et texte",
      description: "Apparence générale et lisibilité",
      colors: [
        { key: 'background', label: 'Couleur de fond', description: "Arrière-plan principal" },
        { key: 'headerBg', label: 'Couleur d\'en-tête', description: "Fond des en-têtes" },
        { key: 'text', label: 'Couleur du texte', description: "Couleur principale du texte" }
      ]
    }
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">Personnalisation des couleurs</Typography>
        <Tooltip title="Restaurer les couleurs par défaut du thème">
          <Button
            size="small"
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={resetColors}
          >
            Réinitialiser
          </Button>
        </Tooltip>
      </Box>

      <Tabs value={activeTab} onChange={handleTabChange} sx={{ mb: 3 }} variant="fullWidth">
        <Tab icon={<PaletteIcon />} label="Couleurs" />
        <Tab icon={<ViewCozyIcon />} label="Aperçu" />
      </Tabs>

      {activeTab === 0 && (
        <Grid container spacing={3}>
          {colorGroups.map((group, idx) => (
            <Grid item xs={12} key={idx}>
              <Typography variant="subtitle1" gutterBottom>{group.title}</Typography>
              <Typography variant="body2" color="text.secondary" paragraph>{group.description}</Typography>
              <Grid container spacing={2}>
                {group.colors.map(({ key, label, description }) => (
                  <Grid item xs={12} sm={6} md={4} key={key}>
                    <Paper variant="outlined" sx={{ p: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Typography variant="subtitle2">{label}</Typography>
                        <Tooltip title={description}>
                          <IconButton size="small" sx={{ ml: 1 }}>
                            <InfoOutlinedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Box
                          onClick={(e) => handleColorClick(e, key)}
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 1,
                            mr: 1,
                            bgcolor: mergedColors[key],
                            border: '1px solid #ddd',
                            cursor: 'pointer',
                            '&:hover': { transform: 'scale(1.05)', transition: 'transform 0.2s' }
                          }}
                          aria-label={`Sélecteur de couleur pour ${label}`}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => { if (e.key === 'Enter') handleColorClick(e, key); }}
                        />
                        <TextField
                          size="small"
                          variant="outlined"
                          value={mergedColors[key]}
                          onChange={(e) => handleInputChange(key, e.target.value)}
                          inputProps={{ maxLength: 7 }}
                          sx={{ width: 100 }}
                        />
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          ))}
        </Grid>
      )}

      {activeTab === 1 && (
        <Paper variant="outlined" sx={{ p: 3, bgcolor: mergedColors.background, color: mergedColors.text }}>
          <Typography variant="h5" sx={{ mb: 2, fontFamily: 'var(--heading-font)', color: mergedColors.primary }}>
            Aperçu du site
          </Typography>
          <Typography variant="body1" sx={{ fontFamily: 'var(--body-font)' }}>
            Ceci est un aperçu de l'apparence de votre site avec les couleurs sélectionnées.
          </Typography>
          <Box sx={{
            mt: 3,
            p: 2,
            bgcolor: mergedColors.headerBg,
            color: mergedColors.text,
            borderRadius: 1
          }}>
            En-tête du site
          </Box>
          <Button variant="contained" sx={{ mt: 2, bgcolor: mergedColors.primary }}>
            Exemple de bouton
          </Button>
        </Paper>
      )}

      <Popover
        open={colorPickerOpen}
        anchorEl={colorPickerAnchor}
        onClose={handleCloseColorPicker}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      >
        {currentColorKey && (
          <SketchPicker
            color={mergedColors[currentColorKey]}
            onChange={handleColorChange}
            presetColors={[
              '#D0021B', '#F5A623', '#F8E71C', '#8B572A',
              '#7ED321', '#417505', '#BD10E0', '#9013FE',
              '#4A90E2', '#50E3C2', '#B8E986', '#000000',
              '#4A4A4A', '#9B9B9B', '#FFFFFF'
            ]}
          />
        )}
      </Popover>
    </Box>
  );
};

export default ColorPalette;

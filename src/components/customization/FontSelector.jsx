// src/components/customization/FontSelector.jsx
import React from 'react';
import { FormControl, InputLabel, Select, MenuItem, Box, Typography, Slider, Grid } from '@mui/material';

const fontFamilies = [
  'Arial, sans-serif',
  'Roboto, sans-serif',
  'Times New Roman, serif',
  'Georgia, serif',
  'Courier New, monospace',
  'Verdana, sans-serif',
  'Montserrat, sans-serif',
  'Playfair Display, serif'
];

const FontSelector = ({ fonts, onFontsChange }) => {
  const handleFontChange = (key, value) => {
    onFontsChange({
      ...fonts,
      [key]: value
    });
  };

  return (
    <div>
      <Typography variant="h6" gutterBottom>
        Personnalisation des polices
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Police des titres</InputLabel>
            <Select
              value={fonts.heading}
              onChange={(e) => handleFontChange('heading', e.target.value)}
              label="Police des titres"
            >
              {fontFamilies.map((font) => (
                <MenuItem key={font} value={font} style={{ fontFamily: font }}>
                  {font.split(',')[0]}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          
          <Box sx={{ mb: 3 }}>
            <Typography>Taille des titres</Typography>
            <Slider
              value={fonts.headingSize}
              onChange={(e, newValue) => handleFontChange('headingSize', newValue)}
              min={16}
              max={48}
              step={1}
              valueLabelDisplay="auto"
            />
          </Box>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Police du texte</InputLabel>
            <Select
              value={fonts.body}
              onChange={(e) => handleFontChange('body', e.target.value)}
              label="Police du texte"
            >
              {fontFamilies.map((font) => (
                <MenuItem key={font} value={font} style={{ fontFamily: font }}>
                  {font.split(',')[0]}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          
          <Box>
            <Typography>Taille du texte</Typography>
            <Slider
              value={fonts.bodySize}
              onChange={(e, newValue) => handleFontChange('bodySize', newValue)}
              min={12}
              max={24}
              step={1}
              valueLabelDisplay="auto"
            />
          </Box>
        </Grid>
      </Grid>
      
      <Box sx={{ mt: 4, p: 2, border: '1px solid #ddd', borderRadius: 1 }}>
        <Typography variant="h5" gutterBottom sx={{ fontFamily: fonts.heading, fontSize: fonts.headingSize }}>
          Exemple de titre
        </Typography>
        <Typography sx={{ fontFamily: fonts.body, fontSize: fonts.bodySize }}>
          Voici un exemple de texte qui montre comment vos choix de polices apparaîtront sur votre site. 
          Les bonnes combinaisons de polices peuvent grandement améliorer la lisibilité et l'esthétique 
          de votre site académique.
        </Typography>
      </Box>
    </div>
  );
};

export default FontSelector;
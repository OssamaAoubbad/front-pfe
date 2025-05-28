// src/components/customization/ThemeSelector.jsx
import React from 'react';
import { Grid, Card, CardContent, CardMedia, Typography, Radio } from '@mui/material';

const themes = [
  { id: 'academic', name: 'Académique', preview: '/images/themes/academic.jpg' },
  { id: 'minimal', name: 'Minimaliste', preview: '/images/themes/minimal.jpg' },
  { id: 'modern', name: 'Moderne', preview: '/images/themes/modern.jpg' },
  { id: 'classic', name: 'Classique', preview: '/images/themes/classic.jpg' }
];

const ThemeSelector = ({ selectedTheme, onThemeChange }) => {
  return (
    <div>
      <Typography variant="h6" gutterBottom>
        Sélectionnez un thème
      </Typography>
      
      <Grid container spacing={3}>
        {themes.map((theme) => (
          <Grid item xs={12} sm={6} md={3} key={theme.id}>
            <Card 
              sx={{ 
                cursor: 'pointer',
                border: selectedTheme === theme.id ? '2px solid #1976d2' : '1px solid #ddd'
              }}
              onClick={() => onThemeChange(theme.id)}
            >
              <CardMedia
                component="img"
                height="140"
                image={theme.preview}
                alt={theme.name}
              />
              <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="body1">{theme.name}</Typography>
                <Radio
                  checked={selectedTheme === theme.id}
                  onChange={() => onThemeChange(theme.id)}
                  value={theme.id}
                  name="theme-selector"
                />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default ThemeSelector;
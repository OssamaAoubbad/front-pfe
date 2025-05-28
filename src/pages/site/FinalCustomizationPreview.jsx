// src/pages/FinalCustomizationPreview.jsx
import React from 'react';
import { 
  Container, Typography, Box, Paper, Tabs, Tab, Button, 
  Grid, Card, CardContent, CardMedia, Radio, TextField, 
  Switch, FormControlLabel, List, ListItem, ListItemText, 
  IconButton, Divider, AppBar, Toolbar, Chip
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PaletteIcon from '@mui/icons-material/Palette';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import MenuIcon from '@mui/icons-material/Menu';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import EditIcon from '@mui/icons-material/Edit';
import DragHandleIcon from '@mui/icons-material/DragHandle';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

// Cette page est uniquement une représentation statique
// pour montrer l'apparence finale de l'interface utilisateur

const FinalCustomizationPreview = () => {
  return (
    <Container maxWidth="lg" sx={{ my: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Personnalisation de votre site web
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Donnez à votre site académique un aspect visuel professionnel et unique
        </Typography>
      </Box>
      
      {/* Status Banner */}
      <Paper 
        sx={{ 
          p: 2, 
          mb: 3, 
          bgcolor: '#e8f5e9', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <CheckCircleIcon sx={{ color: '#2e7d32', mr: 1 }} />
          <Typography variant="body1" color="textPrimary">
            Votre site est actif et publié à l'adresse: <strong>university-platform.com/professors/smith</strong>
          </Typography>
        </Box>
        <Button variant="outlined" color="primary" startIcon={<VisibilityIcon />}>
          Voir mon site
        </Button>
      </Paper>
      
      {/* Main Panel */}
      <Paper elevation={2} sx={{ mb: 4, overflow: 'hidden' }}>
        {/* Panel Header */}
        <AppBar position="static" color="default" elevation={0} sx={{ borderBottom: '1px solid #e0e0e0' }}>
          <Toolbar sx={{ justifyContent: 'space-between' }}>
            <Typography variant="h6">Personnaliser l'apparence</Typography>
            <Box>
              <Button 
                variant="contained" 
                color="primary" 
                startIcon={<SaveIcon />}
                sx={{ ml: 1 }}
              >
                Enregistrer les modifications
              </Button>
            </Box>
          </Toolbar>
        </AppBar>
        
        {/* Tabs */}
        <Tabs 
          value={0} 
          sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}
        >
          <Tab label="Thème" icon={<PaletteIcon />} iconPosition="start" />
          <Tab label="Couleurs" icon={<PaletteIcon />} iconPosition="start" />
          <Tab label="Typographie" icon={<TextFieldsIcon />} iconPosition="start" />
          <Tab label="Navigation" icon={<MenuIcon />} iconPosition="start" />
          <Tab label="Sections" icon={<VisibilityIcon />} iconPosition="start" />
        </Tabs>
        
        {/* Theme Selection Tab Content */}
        <Box sx={{ p: 3 }}>
          <Typography variant="subtitle1" gutterBottom>
            Sélectionnez un thème pour votre site académique
          </Typography>
          <Typography variant="body2" color="textSecondary" paragraph>
            Le thème définit l'apparence générale et le style de votre site. Vous pourrez personnaliser les couleurs et les polices ensuite.
          </Typography>
          
          <Grid container spacing={3} sx={{ mt: 1 }}>
            {/* Academic Theme */}
            <Grid item xs={12} sm={6} md={3}>
              <Card 
                sx={{ 
                  cursor: 'pointer',
                  boxShadow: '0 0 0 3px #1976d2',
                  position: 'relative'
                }}
              >
                <Chip 
                  label="Sélectionné" 
                  color="primary" 
                  size="small"
                  sx={{ 
                    position: 'absolute', 
                    top: 10, 
                    right: 10,
                    zIndex: 1
                  }}
                />
                <CardMedia
                  component="img"
                  height="140"
                  image="https://via.placeholder.com/400x200/1976d2/ffffff?text=Académique"
                  alt="Thème Académique"
                />
                <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="body1">Académique</Typography>
                  <Radio checked={true} />
                </CardContent>
              </Card>
            </Grid>
            
            {/* Modern Theme */}
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ cursor: 'pointer' }}>
                <CardMedia
                  component="img"
                  height="140"
                  image="https://via.placeholder.com/400x200/3f51b5/ffffff?text=Moderne"
                  alt="Thème Moderne"
                />
                <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="body1">Moderne</Typography>
                  <Radio checked={false} />
                </CardContent>
              </Card>
            </Grid>
            
            {/* Minimal Theme */}
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ cursor: 'pointer' }}>
                <CardMedia
                  component="img"
                  height="140"
                  image="https://via.placeholder.com/400x200/212121/ffffff?text=Minimaliste"
                  alt="Thème Minimaliste"
                />
                <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="body1">Minimaliste</Typography>
                  <Radio checked={false} />
                </CardContent>
              </Card>
            </Grid>
            
            {/* Classic Theme */}
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ cursor: 'pointer' }}>
                <CardMedia
                  component="img"
                  height="140"
                  image="https://via.placeholder.com/400x200/8b0000/ffffff?text=Classique"
                  alt="Thème Classique"
                />
                <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="body1">Classique</Typography>
                  <Radio checked={false} />
                </CardContent>
              </Card>
            </Grid>
          </Grid>
          
          {/* Preview Section */}
          <Paper variant="outlined" sx={{ mt: 4, p: 3 }}>
            <Typography variant="subtitle1" gutterBottom>
              Aperçu du thème sélectionné
            </Typography>
            <Box 
              sx={{ 
                p: 3, 
                border: '1px solid #e0e0e0', 
                borderRadius: 1,
                bgcolor: '#f9f9f9'
              }}
            >
              {/* Theme Preview - Header */}
              <Box sx={{ mb: 3, pb: 2, borderBottom: '3px solid #1976d2' }}>
                <Typography variant="h5" sx={{ color: '#1976d2' }}>
                  Dr. Jane Smith
                </Typography>
                <Typography variant="subtitle1">
                  Professeur en Intelligence Artificielle
                </Typography>
              </Box>
              
              {/* Theme Preview - Content */}
              <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                  <Typography variant="h6" gutterBottom>Publications récentes</Typography>
                  <List>
                    <ListItem>
                      <ListItemText 
                        primary="Deep Learning Approaches for Natural Language Processing"
                        secondary="Journal of AI Research, 2024"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText 
                        primary="Transformer Models in Education"
                        secondary="Educational Technology Journal, 2023"
                      />
                    </ListItem>
                  </List>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>Contact</Typography>
                      <Typography variant="body2">
                        Email: j.smith@university.edu<br />
                        Bureau: Bâtiment A, Bureau 302<br />
                        Heures de consultation: Mercredi 14h-16h
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </Paper>
        </Box>
      </Paper>
      
      {/* Navigation Editor Panel (Preview of another tab) */}
      <Paper elevation={2} sx={{ mb: 4 }}>
        <AppBar position="static" color="default" elevation={0} sx={{ borderBottom: '1px solid #e0e0e0' }}>
          <Toolbar>
            <Typography variant="h6">Aperçu de l'éditeur de navigation</Typography>
          </Toolbar>
        </AppBar>
        
        <Box sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="subtitle1">Configurez les éléments du menu</Typography>
            <Button variant="contained" size="small">Ajouter un élément</Button>
          </Box>
          
          <List sx={{ bgcolor: '#f5f5f5', borderRadius: 1 }}>
            <ListItem
              sx={{ bgcolor: 'white', mb: 1, borderRadius: 1 }}
              secondaryAction={
                <Box>
                  <FormControlLabel
                    control={<Switch defaultChecked size="small" />}
                    label="Visible"
                  />
                  <IconButton size="small"><EditIcon fontSize="small" /></IconButton>
                </Box>
              }
            >
              <DragHandleIcon sx={{ mr: 2, color: '#757575' }} />
              <ListItemText primary="Accueil" secondary="/" />
            </ListItem>
            
            <ListItem
              sx={{ bgcolor: 'white', mb: 1, borderRadius: 1 }}
              secondaryAction={
                <Box>
                  <FormControlLabel
                    control={<Switch defaultChecked size="small" />}
                    label="Visible"
                  />
                  <IconButton size="small"><EditIcon fontSize="small" /></IconButton>
                </Box>
              }
            >
              <DragHandleIcon sx={{ mr: 2, color: '#757575' }} />
              <ListItemText primary="Publications" secondary="/publications" />
            </ListItem>
            
            <ListItem
              sx={{ bgcolor: 'white', mb: 1, borderRadius: 1 }}
              secondaryAction={
                <Box>
                  <FormControlLabel
                    control={<Switch defaultChecked size="small" />}
                    label="Visible"
                  />
                  <IconButton size="small"><EditIcon fontSize="small" /></IconButton>
                </Box>
              }
            >
              <DragHandleIcon sx={{ mr: 2, color: '#757575' }} />
              <ListItemText primary="CV" secondary="/cv" />
            </ListItem>
            
            <ListItem
              sx={{ bgcolor: 'white', mb: 1, borderRadius: 1, opacity: 0.6 }}
              secondaryAction={
                <Box>
                  <FormControlLabel
                    control={<Switch size="small" />}
                    label="Visible"
                  />
                  <IconButton size="small"><EditIcon fontSize="small" /></IconButton>
                </Box>
              }
            >
              <DragHandleIcon sx={{ mr: 2, color: '#757575' }} />
              <ListItemText primary="Cours" secondary="/courses" />
            </ListItem>
          </List>
          
          <Box sx={{ mt: 3, p: 2, bgcolor: '#f9f7f2', borderRadius: 1 }}>
            <Typography variant="subtitle2" gutterBottom>
              <VisibilityIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 1 }} />
              Aperçu du menu
            </Typography>
            <Box sx={{ mt: 1, display: 'flex', gap: 2 }}>
              <Button variant="text" color="primary">Accueil</Button>
              <Button variant="text" color="primary">Publications</Button>
              <Button variant="text" color="primary">CV</Button>
            </Box>
          </Box>
        </Box>
      </Paper>
      
      {/* Section Visibility Panel (Preview of another tab) */}
      <Paper elevation={2}>
        <AppBar position="static" color="default" elevation={0} sx={{ borderBottom: '1px solid #e0e0e0' }}>
          <Toolbar>
            <Typography variant="h6">Aperçu de la visibilité des sections</Typography>
          </Toolbar>
        </AppBar>
        
        <Box sx={{ p: 3 }}>
          <Typography variant="subtitle1" gutterBottom>
            Activez ou désactivez les sections de votre site
          </Typography>
          
          <List>
            <Paper variant="outlined" sx={{ mb: 2 }}>
              <ListItem>
                <ListItemText 
                  primary="Profil et informations personnelles" 
                  secondary="Informations de base, photo, titre, affiliation"
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Visible"
                />
              </ListItem>
            </Paper>
            
            <Paper variant="outlined" sx={{ mb: 2 }}>
              <ListItem>
                <ListItemText 
                  primary="Publications scientifiques" 
                  secondary="Articles, livres, chapitres, conférences"
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Visible"
                />
              </ListItem>
            </Paper>
            
            <Paper variant="outlined" sx={{ mb: 2 }}>
              <ListItem>
                <ListItemText 
                  primary="Curriculum Vitae" 
                  secondary="Expérience, formation, compétences"
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Visible"
                />
              </ListItem>
            </Paper>
            
            <Paper variant="outlined" sx={{ mb: 2 }}>
              <ListItem>
                <ListItemText 
                  primary="Cours enseignés" 
                  secondary="Descriptions, ressources, horaires"
                />
                <FormControlLabel
                  control={<Switch />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <VisibilityOffIcon fontSize="small" sx={{ mr: 0.5 }} />
                      Masquée
                    </Box>
                  }
                />
              </ListItem>
            </Paper>
            
            <Paper variant="outlined" sx={{ mb: 2 }}>
              <ListItem>
                <ListItemText 
                  primary="Projets de recherche" 
                  secondary="Projets en cours et passés, collaborations"
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Visible"
                />
              </ListItem>
            </Paper>
          </List>
        </Box>
      </Paper>
    </Container>
  );
};

export default FinalCustomizationPreview;
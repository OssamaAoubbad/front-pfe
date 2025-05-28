// src/components/customization/SectionVisibility.jsx
import React from 'react';
import { 
  List, ListItem, ListItemText, Switch, FormControlLabel, 
  Typography, Box, Divider, Accordion, AccordionSummary, 
  AccordionDetails, Card, CardContent 
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const SectionVisibility = ({ sections, onSectionsChange }) => {
  const handleToggleSection = (sectionId) => {
    onSectionsChange({
      ...sections,
      [sectionId]: !sections[sectionId]
    });
  };
  
  // Liste des sections disponibles avec leurs descriptions
  const availableSections = [
    {
      id: 'profile',
      name: 'Profil',
      description: 'Informations personnelles et professionnelles'
    },
    {
      id: 'cv',
      name: 'CV',
      description: 'Curriculum Vitae complet avec parcours et compétences'
    },
    {
      id: 'publications',
      name: 'Publications',
      description: 'Liste de vos articles, livres et autres publications scientifiques'
    },
    {
      id: 'courses',
      name: 'Cours',
      description: 'Cours que vous dispensez avec leurs ressources associées'
    },
    {
      id: 'research',
      name: 'Recherche',
      description: 'Projets de recherche en cours et passés'
    },
    {
      id: 'conferences',
      name: 'Conférences',
      description: 'Participations à des conférences et événements académiques'
    },
    {
      id: 'contact',
      name: 'Contact',
      description: 'Coordonnées et formulaire de contact'
    }
  ];

  return (
    <div>
      <Typography variant="h6" gutterBottom>
        Visibilité des sections
      </Typography>
      
      <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
        Activez ou désactivez les sections que vous souhaitez afficher sur votre site.
      </Typography>
      
      <Box sx={{ mb: 4 }}>
        <Card>
          <CardContent>
            <Typography variant="subtitle2" color="primary">
              Astuce
            </Typography>
            <Typography variant="body2">
              Désactiver une section la masque complètement sur votre site public, mais vos données 
              restent enregistrées et vous pouvez la réactiver à tout moment.
            </Typography>
          </CardContent>
        </Card>
      </Box>
      
      {availableSections.map((section) => (
        <Accordion key={section.id}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls={`section-${section.id}-content`}
            id={`section-${section.id}-header`}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'space-between' }}>
              <Typography>{section.name}</Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={sections[section.id] || false}
                    onChange={() => handleToggleSection(section.id)}
                    onClick={(e) => e.stopPropagation()}
                    onFocus={(e) => e.stopPropagation()}
                  />
                }
                label={sections[section.id] ? "Visible" : "Masquée"}
                onClick={(e) => e.stopPropagation()}
              />
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" color="textSecondary">
              {section.description}
            </Typography>
            
            {section.id === 'publications' && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2">Options supplémentaires</Typography>
                <FormControlLabel
                  control={
                    <Switch
                      size="small"
                      checked={sections.publicationOptions?.showAbstract || false}
                      onChange={() => {
                        onSectionsChange({
                          ...sections,
                          publicationOptions: {
                            ...sections.publicationOptions,
                            showAbstract: !sections.publicationOptions?.showAbstract
                          }
                        });
                      }}
                    />
                  }
                  label="Afficher les résumés"
                />
              </Box>
            )}
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
};

export default SectionVisibility;
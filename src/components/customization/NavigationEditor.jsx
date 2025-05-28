// src/components/customization/NavigationEditor.jsx
import React, { useState } from 'react';
import { 
  List, ListItem, ListItemText, IconButton, TextField, Button, 
  Dialog, DialogTitle, DialogContent, DialogActions, Box, 
  Typography, Switch, FormControlLabel, Divider 
} from '@mui/material';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import DragHandleIcon from '@mui/icons-material/DragHandle';

const NavigationEditor = ({ navigation, onNavigationChange }) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    
    const items = Array.from(navigation);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    
    onNavigationChange(items);
  };

  const openAddDialog = () => {
    setCurrentItem({ label: '', link: '', visible: true });
    setIsEditing(false);
    setDialogOpen(true);
  };

  const openEditDialog = (item, index) => {
    setCurrentItem({ ...item, index });
    setIsEditing(true);
    setDialogOpen(true);
  };

  const handleDialogSave = () => {
    if (isEditing) {
      const newNavigation = [...navigation];
      newNavigation[currentItem.index] = {
        label: currentItem.label,
        link: currentItem.link,
        visible: currentItem.visible
      };
      onNavigationChange(newNavigation);
    } else {
      onNavigationChange([
        ...navigation,
        {
          label: currentItem.label,
          link: currentItem.link,
          visible: currentItem.visible
        }
      ]);
    }
    setDialogOpen(false);
  };

  const handleDelete = (index) => {
    const newNavigation = [...navigation];
    newNavigation.splice(index, 1);
    onNavigationChange(newNavigation);
  };

  const handleToggleVisibility = (index) => {
    const newNavigation = [...navigation];
    newNavigation[index].visible = !newNavigation[index].visible;
    onNavigationChange(newNavigation);
  };

  return (
    <div>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6">Configuration de la navigation</Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          onClick={openAddDialog}
        >
          Ajouter un élément
        </Button>
      </Box>
      
      <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
        Faites glisser les éléments pour réorganiser votre menu de navigation.
      </Typography>
      
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="navigation-items">
          {(provided) => (
            <List
              {...provided.droppableProps}
              ref={provided.innerRef}
              sx={{ bgcolor: '#f5f5f5', borderRadius: 1, mb: 2 }}
            >
              {navigation.map((item, index) => (
                <Draggable key={index} draggableId={`item-${index}`} index={index}>
                  {(provided) => (
                    <ListItem
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      sx={{ 
                        bgcolor: 'white', 
                        mb: 1, 
                        borderRadius: 1,
                        opacity: item.visible ? 1 : 0.5 
                      }}
                    >
                      <div {...provided.dragHandleProps} style={{ marginRight: 10 }}>
                        <DragHandleIcon />
                      </div>
                      <ListItemText 
                        primary={item.label} 
                        secondary={item.link}
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={item.visible}
                            onChange={() => handleToggleVisibility(index)}
                            size="small"
                          />
                        }
                        label="Visible"
                      />
                      <IconButton onClick={() => openEditDialog(item, index)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton onClick={() => handleDelete(index)}>
                        <DeleteIcon />
                      </IconButton>
                    </ListItem>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </List>
          )}
        </Droppable>
      </DragDropContext>
      
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle>{isEditing ? 'Modifier' : 'Ajouter'} un élément de navigation</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Libellé"
            fullWidth
            value={currentItem?.label || ''}
            onChange={(e) => setCurrentItem({...currentItem, label: e.target.value})}
          />
          <TextField
            margin="dense"
            label="Lien"
            fullWidth
            value={currentItem?.link || ''}
            onChange={(e) => setCurrentItem({...currentItem, link: e.target.value})}
            helperText="Ex: /publications, /cv, /cours"
          />
          <FormControlLabel
            control={
              <Switch
                checked={currentItem?.visible || false}
                onChange={(e) => setCurrentItem({...currentItem, visible: e.target.checked})}
              />
            }
            label="Visible dans le menu"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Annuler</Button>
          <Button onClick={handleDialogSave} variant="contained" color="primary">
            Enregistrer
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default NavigationEditor;
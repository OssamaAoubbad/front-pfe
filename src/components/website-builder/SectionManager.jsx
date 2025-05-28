// src/components/website-builder/SectionManager.jsx - Corrigé
import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { 
  HiOutlineViewList, 
  HiOutlinePlusCircle, 
  HiOutlineX, 
  HiOutlineEye, 
  HiOutlineEyeOff,
  HiOutlinePencil,
  HiOutlineTrash,
  HiOutlineDocumentText,
  HiOutlinePaperClip,
  HiOutlineUser,
  HiOutlineAcademicCap,
  HiOutlineCollection,
  HiOutlinePhotograph,
  HiOutlineCalendar,
  HiOutlineChartBar
} from 'react-icons/hi';

// Composant principal pour la gestion des sections
export default function SectionManager({ sections = [], onChange }) {
  const [editingSectionId, setEditingSectionId] = useState(null);
  const [showAddSection, setShowAddSection] = useState(false);
  
  // Types de sections disponibles avec leurs icônes
  const sectionTypes = [
    { id: 'hero', name: 'Héro', icon: <HiOutlineAcademicCap className="w-5 h-5" /> },
    { id: 'about', name: 'À propos', icon: <HiOutlineUser className="w-5 h-5" /> },
    { id: 'publications', name: 'Publications', icon: <HiOutlineDocumentText className="w-5 h-5" /> },
    { id: 'courses', name: 'Cours', icon: <HiOutlinePaperClip className="w-5 h-5" /> },
    { id: 'research', name: 'Recherche', icon: <HiOutlineChartBar className="w-5 h-5" /> },
    { id: 'gallery', name: 'Galerie', icon: <HiOutlinePhotograph className="w-5 h-5" /> },
    { id: 'events', name: 'Événements', icon: <HiOutlineCalendar className="w-5 h-5" /> },
    { id: 'custom', name: 'Personnalisée', icon: <HiOutlineCollection className="w-5 h-5" /> }
  ];
  
  // Obtenir l'icône pour un type de section
  const getSectionIcon = (sectionType) => {
    const section = sectionTypes.find(t => t.id === sectionType);
    return section ? section.icon : <HiOutlineCollection className="w-5 h-5" />;
  };
  
  // Gérer la fin du glisser-déposer
  const handleDragEnd = (result) => {
    if (!result.destination) return;
    
    const items = Array.from(sections || []);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    
    // Mettre à jour l'ordre
    const updatedSections = items.map((item, index) => ({
      ...item,
      order: index + 1
    }));
    
    onChange(updatedSections);
  };
  
  // Basculer la visibilité d'une section
  const toggleSectionVisibility = (sectionId) => {
    if (!sections) return;
    
    const updatedSections = sections.map(section => {
      if (section.id === sectionId) {
        return {
          ...section,
          visible: !section.visible
        };
      }
      return section;
    });
    
    onChange(updatedSections);
  };
  
  // Supprimer une section
  const deleteSection = (sectionId) => {
    if (!sections) return;
    
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette section ?')) {
      const updatedSections = sections.filter(section => section.id !== sectionId);
      onChange(updatedSections);
    }
  };
  
  // Ajouter une nouvelle section
  const addSection = (sectionType) => {
    const newSection = {
      id: `${sectionType}-${Date.now()}`,
      type: sectionType,
      title: sectionTypes.find(t => t.id === sectionType)?.name || 'Nouvelle section',
      content: getDefaultContentForType(sectionType),
      order: (sections || []).length + 1,
      visible: true
    };
    
    onChange([...(sections || []), newSection]);
    setShowAddSection(false);
    setEditingSectionId(newSection.id);
  };
  
  // Obtenir le contenu par défaut pour un type de section
  const getDefaultContentForType = (type) => {
    switch (type) {
      case 'hero':
        return {
          title: 'Votre Nom',
          subtitle: 'Titre Professionnel',
          description: 'Courte description de votre profil académique',
          buttonText: 'Voir mes publications',
          buttonLink: '#publications'
        };
      case 'about':
        return {
          bio: 'Votre biographie professionnelle...',
          image: null,
          contactInfo: {
            email: 'email@exemple.com',
            office: 'Bureau',
            phone: 'Téléphone'
          }
        };
      case 'publications':
        return {
          displayMode: 'list',
          groupBy: 'year',
          maxItems: 10,
          showAbstract: false
        };
      case 'courses':
        return {
          displayMode: 'grid',
          showDescription: true,
          maxItems: 6
        };
      case 'custom':
        return {
          title: 'Titre personnalisé',
          content: 'Contenu personnalisé...',
          layout: 'standard'
        };
      default:
        return {};
    }
  };

  // Mettre à jour le titre d'une section
  const updateSectionTitle = (sectionId, newTitle) => {
    if (!sections) return;
    
    const updatedSections = sections.map(section => {
      if (section.id === sectionId) {
        return {
          ...section,
          title: newTitle
        };
      }
      return section;
    });
    
    onChange(updatedSections);
  };

  // S'assurer que sections est un tableau
  const safeSections = Array.isArray(sections) ? sections : [];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-base font-medium text-gray-800">Sections du site</h3>
        <button
          type="button"
          className="flex items-center text-sm text-blue-600 hover:text-blue-800"
          onClick={() => setShowAddSection(!showAddSection)}
        >
          <HiOutlinePlusCircle className="w-5 h-5 mr-1" />
          Ajouter une section
        </button>
      </div>
      
      {/* Ajouter une nouvelle section */}
      {showAddSection && (
        <div className="p-4 border rounded-md bg-gray-50">
          <div className="flex justify-between items-center mb-3">
            <h4 className="text-sm font-medium text-gray-700">Choisir un type de section</h4>
            <button
              type="button"
              className="text-gray-500 hover:text-gray-700"
              onClick={() => setShowAddSection(false)}
            >
              <HiOutlineX className="w-5 h-5" />
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            {sectionTypes.map((type) => (
              <button
                key={type.id}
                type="button"
                className="flex items-center p-3 border rounded-md hover:bg-gray-100 transition-colors"
                onClick={() => addSection(type.id)}
              >
                <div className="mr-2 text-blue-600">
                  {type.icon}
                </div>
                <span className="text-sm">{type.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      
      {/* Liste des sections existantes */}
      {safeSections.length === 0 ? (
        <div className="text-center p-6 border rounded-md bg-gray-50">
          <HiOutlineViewList className="w-8 h-8 mx-auto text-gray-400" />
          <p className="mt-2 text-gray-500">Aucune section. Ajoutez votre première section pour commencer.</p>
        </div>
      ) : (
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="sections">
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="space-y-2"
              >
                {safeSections
                  .sort((a, b) => (a.order || 0) - (b.order || 0))
                  .map((section, index) => (
                    <Draggable key={section.id} draggableId={section.id} index={index}>
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className={`
                            border rounded-md p-3 bg-white ${!section.visible ? 'opacity-60' : ''}
                          `}
                        >
                          <div className="flex items-center justify-between">
                            {/* Poignée de glisser-déposer et titre */}
                            <div className="flex items-center flex-1">
                              <div 
                                {...provided.dragHandleProps}
                                className="cursor-move px-1 text-gray-400 hover:text-gray-600"
                              >
                                <HiOutlineViewList className="w-5 h-5" />
                              </div>
                              <div className="ml-2 flex items-center">
                                <div className="mr-2 text-blue-600">
                                  {getSectionIcon(section.type)}
                                </div>
                                
                                {editingSectionId === section.id ? (
                                  <input
                                    type="text"
                                    value={section.title || ''}
                                    onChange={(e) => updateSectionTitle(section.id, e.target.value)}
                                    onBlur={() => setEditingSectionId(null)}
                                    autoFocus
                                    className="border-b bg-blue-50 px-1 text-sm focus:outline-none focus:border-blue-500"
                                  />
                                ) : (
                                  <div className="flex items-center">
                                    <span className="text-sm font-medium">{section.title || 'Sans titre'}</span>
                                    <button
                                      className="ml-2 text-gray-400 hover:text-gray-600"
                                      onClick={() => setEditingSectionId(section.id)}
                                    >
                                      <HiOutlinePencil className="w-4 h-4" />
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                            
                            {/* Actions */}
                            <div className="flex space-x-2">
                              <button
                                type="button"
                                className={`p-1 rounded-md ${
                                  section.visible 
                                    ? 'text-green-600 hover:bg-green-50' 
                                    : 'text-gray-400 hover:bg-gray-50'
                                }`}
                                onClick={() => toggleSectionVisibility(section.id)}
                                title={section.visible ? 'Masquer' : 'Afficher'}
                              >
                                {section.visible ? (
                                  <HiOutlineEye className="w-5 h-5" />
                                ) : (
                                  <HiOutlineEyeOff className="w-5 h-5" />
                                )}
                              </button>
                              
                              <button
                                type="button"
                                className="p-1 rounded-md text-red-600 hover:bg-red-50"
                                onClick={() => deleteSection(section.id)}
                                title="Supprimer"
                              >
                                <HiOutlineTrash className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                          
                          {/* Indication du type de section */}
                          <div className="mt-1 ml-8 text-xs text-gray-500">
                            {sectionTypes.find(t => t.id === section.type)?.name || section.type}
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      )}
    </div>
  );
}
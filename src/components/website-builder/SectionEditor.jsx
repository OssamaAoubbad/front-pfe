jsx
// src/components/website-builder/SectionEditor.jsx
// Ce composant permet d'éditer le contenu spécifique d'une section
import React, { useState } from 'react';
import { 
  HiX, 
  HiArrowLeft,
  HiOutlineSave,
  HiOutlineTrash,
  HiOutlineEye,
  HiOutlinePhotograph,
  HiOutlinePencilAlt
} from 'react-icons/hi';

export default function SectionEditor({ section, onSave, onCancel }) {
  const [formData, setFormData] = useState({ ...section });
  
  // Gérer les changements de champs
  const handleFieldChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      content: {
        ...prev.content,
        [field]: value
      }
    }));
  };
  
  // Gérer les changements de champs imbriqués
  const handleNestedFieldChange = (parent, field, value) => {
    setFormData(prev => ({
      ...prev,
      content: {
        ...prev.content,
        [parent]: {
          ...prev.content[parent],
          [field]: value
        }
      }
    }));
  };
  
  // Sauvegarder les modifications
  const handleSave = () => {
    onSave(formData);
  };
  
  // Afficher les champs d'édition en fonction du type de section
  const renderEditorFields = () => {
    switch (formData.type) {
      case 'hero':
        return renderHeroEditor();
      case 'about':
        return renderAboutEditor();
      case 'publications':
        return renderPublicationsEditor();
      case 'courses':
        return renderCoursesEditor();
      case 'research':
        return renderResearchEditor();
      case 'custom':
        return renderCustomEditor();
      default:
        return (
          <div className="p-4 bg-yellow-50 text-yellow-800 rounded-md">
            L'éditeur pour ce type de section n'est pas encore disponible.
          </div>
        );
    }
  };
  
  // Éditeur pour la section Hero
  const renderHeroEditor = () => {
    const { content } = formData;
    
    return (
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Titre principal</label>
          <input
            type="text"
            value={content.title || ''}
            onChange={(e) => handleFieldChange('title', e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Ex: Prof. Jean Dupont"
          />
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Sous-titre</label>
          <input
            type="text"
            value={content.subtitle || ''}
            onChange={(e) => handleFieldChange('subtitle', e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Ex: Département d'Informatique, Université Cadi Ayyad"
          />
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea
            rows="3"
            value={content.description || ''}
            onChange={(e) => handleFieldChange('description', e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Courte description de votre profil académique"
          />
        </div>
        
        <div className="flex space-x-4">
          <div className="space-y-2 flex-1">
            <label className="block text-sm font-medium text-gray-700">Texte du bouton</label>
            <input
              type="text"
              value={content.buttonText || ''}
              onChange={(e) => handleFieldChange('buttonText', e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Ex: Voir mes publications"
            />
          </div>
          
          <div className="space-y-2 flex-1">
            <label className="block text-sm font-medium text-gray-700">Lien du bouton</label>
            <input
              type="text"
              value={content.buttonLink || ''}
              onChange={(e) => handleFieldChange('buttonLink', e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Ex: #publications"
            />
          </div>
        </div>
      </div>
    );
  };
  
  // Éditeur pour la section À propos
  const renderAboutEditor = () => {
    const { content } = formData;
    
    return (
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Biographie</label>
          <textarea
            rows="5"
            value={content.bio || ''}
            onChange={(e) => handleFieldChange('bio', e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Votre biographie professionnelle..."
          />
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Photo de profil</label>
          <div className="flex items-center space-x-3">
            <div className="h-20 w-20 border rounded-md overflow-hidden bg-gray-100 flex items-center justify-center">
              {content.image ? (
                <img src={content.image} alt="Profil" className="h-full w-full object-cover" />
              ) : (
                <HiOutlinePhotograph className="h-8 w-8 text-gray-400" />
              )}
            </div>
            <button
              type="button"
              className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50"
            >
              Télécharger
            </button>
            {content.image && (
              <button
                type="button"
                className="px-3 py-1 border border-red-300 rounded-md text-sm text-red-700 hover:bg-red-50"
                onClick={() => handleFieldChange('image', null)}
              >
                Supprimer
              </button>
            )}
          </div>
        </div>
        
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">Informations de contact</label>
          
          <div className="space-y-2">
            <label className="block text-xs text-gray-500">Email</label>
            <input
              type="email"
              value={content.contactInfo?.email || ''}
              onChange={(e) => handleNestedFieldChange('contactInfo', 'email', e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="votre.email@exemple.com"
            />
          </div>
          
          <div className="space-y-2">
            <label className="block text-xs text-gray-500">Bureau</label>
            <input
              type="text"
              value={content.contactInfo?.office || ''}
              onChange={(e) => handleNestedFieldChange('contactInfo', 'office', e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Bâtiment A, Bureau 123"
            />
          </div>
          
          <div className="space-y-2">
            <label className="block text-xs text-gray-500">Téléphone</label>
            <input
              type="text"
              value={content.contactInfo?.phone || ''}
              onChange={(e) => handleNestedFieldChange('contactInfo', 'phone', e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="+212 XXX XXX XXX"
            />
          </div>
        </div>
      </div>
    );
  };
  
  // Éditeur pour la section Publications
  const renderPublicationsEditor = () => {
    const { content } = formData;
    
    return (
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Mode d'affichage</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              className={`
                px-3 py-2 border rounded-md text-sm text-center transition-colors
                ${content.displayMode === 'list' 
                  ? 'bg-blue-100 border-blue-500 text-blue-700' 
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'}
              `}
              onClick={() => handleFieldChange('displayMode', 'list')}
            >
              Liste
            </button>
            <button
              type="button"
              className={`
                px-3 py-2 border rounded-md text-sm text-center transition-colors
                ${content.displayMode === 'grid' 
                  ? 'bg-blue-100 border-blue-500 text-blue-700' 
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'}
              `}
              onClick={() => handleFieldChange('displayMode', 'grid')}
            >
              Grille
            </button>
          </div>
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Grouper par</label>
          <select
            value={content.groupBy || 'year'}
            onChange={(e) => handleFieldChange('groupBy', e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          >
            <option value="year">Année</option>
            <option value="type">Type de publication</option>
            <option value="journal">Journal/Conférence</option>
            <option value="none">Ne pas grouper</option>
          </select>
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Nombre maximum de publications
          </label>
          <input
            type="number"
            min="1"
            max="50"
            value={content.maxItems || 10}
            onChange={(e) => handleFieldChange('maxItems', parseInt(e.target.value))}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="show-abstract"
            checked={content.showAbstract || false}
            onChange={(e) => handleFieldChange('showAbstract', e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="show-abstract" className="ml-2 block text-sm text-gray-700">
            Afficher les résumés
          </label>
        </div>
      </div>
    );
  };
  
  // Éditeur pour la section Cours
  const renderCoursesEditor = () => {
    const { content } = formData;
    
    return (
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Mode d'affichage</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              className={`
                px-3 py-2 border rounded-md text-sm text-center transition-colors
                ${content.displayMode === 'list' 
                  ? 'bg-blue-100 border-blue-500 text-blue-700' 
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'}
              `}
              onClick={() => handleFieldChange('displayMode', 'list')}
            >
              Liste
            </button>
            <button
              type="button"
              className={`
                px-3 py-2 border rounded-md text-sm text-center transition-colors
                ${content.displayMode === 'grid' 
                  ? 'bg-blue-100 border-blue-500 text-blue-700' 
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'}
              `}
              onClick={() => handleFieldChange('displayMode', 'grid')}
            >
              Grille
            </button>
          </div>
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Nombre maximum de cours
          </label>
          <input
            type="number"
            min="1"
            max="20"
            value={content.maxItems || 6}
            onChange={(e) => handleFieldChange('maxItems', parseInt(e.target.value))}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="show-description"
            checked={content.showDescription || false}
            onChange={(e) => handleFieldChange('showDescription', e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="show-description" className="ml-2 block text-sm text-gray-700">
            Afficher les descriptions
          </label>
        </div>
      </div>
    );
  };
  
  // Éditeur pour la section Recherche
  const renderResearchEditor = () => {
    const { content } = formData;
    
    return (
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Style de présentation</label>
          <select
            value={content.style || 'standard'}
            onChange={(e) => handleFieldChange('style', e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          >
            <option value="standard">Standard</option>
            <option value="timeline">Chronologique</option>
            <option value="cards">Cartes</option>
          </select>
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Description de vos axes de recherche
          </label>
          <textarea
            rows="4"
            value={content.researchDescription || ''}
            onChange={(e) => handleFieldChange('researchDescription', e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Décrivez vos principaux axes de recherche..."
          />
        </div>
      </div>
    );
  };
  
  // Éditeur pour une section personnalisée
  const renderCustomEditor = () => {
    const { content } = formData;
    
    return (
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Titre de la section</label>
          <input
            type="text"
            value={content.title || ''}
            onChange={(e) => handleFieldChange('title', e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Titre de votre section personnalisée"
          />
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Contenu</label>
          <textarea
            rows="8"
            value={content.content || ''}
            onChange={(e) => handleFieldChange('content', e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Contenu de la section..."
          />
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Mise en page</label>
          <select
            value={content.layout || 'standard'}
            onChange={(e) => handleFieldChange('layout', e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          >
            <option value="standard">Standard</option>
            <option value="centered">Centré</option>
            <option value="boxed">Encadré</option>
            <option value="filled">Fond coloré</option>
          </select>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-h-[80vh] overflow-y-auto">
      <div className="flex justify-between items-center mb-6 pb-3 border-b">
        <div className="flex items-center">
          <button
            onClick={onCancel}
            className="mr-3 text-gray-500 hover:text-gray-700"
          >
            <HiArrowLeft className="h-5 w-5" />
          </button>
          <h2 className="text-lg font-medium text-gray-800">
            Éditer la section "{formData.title}"
          </h2>
        </div>
        <button
          onClick={onCancel}
          className="text-gray-500 hover:text-gray-700"
        >
          <HiX className="h-5 w-5" />
        </button>
      </div>
      
      <div className="mb-6">
        {renderEditorFields()}
      </div>
      
      <div className="flex justify-end space-x-3 pt-4 border-t">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
        >
          Annuler
        </button>
        <button
          type="button"
          onClick={handleSave}
          className="px-4 py-2 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700"
        >
          <HiOutlineSave className="w-4 h-4 mr-1 inline-block" />
          Enregistrer
        </button>
      </div>
    </div>
  );
}
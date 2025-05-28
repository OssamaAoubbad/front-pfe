// src/components/website-builder/LayoutEditor.jsx - Corrigé
import React from 'react';
import { 
  HiOutlineTemplate, 
  HiOutlineMenuAlt1, 
  HiOutlineMenuAlt2, 
  HiOutlineMenuAlt3,
  HiOutlineViewGrid,
  HiChevronUp,
  HiChevronDown
} from 'react-icons/hi';

export default function LayoutEditor({ layout = {}, onChange }) {
  // Garantir que layout est toujours un objet
  const safeLayout = layout || {};
  
  // Options disponibles pour les styles de header
  const headerStyleOptions = [
    { value: 'sticky', label: 'Fixe en haut', icon: <HiChevronUp className="w-4 h-4" /> },
    { value: 'standard', label: 'Standard', icon: <HiOutlineMenuAlt2 className="w-4 h-4" /> },
    { value: 'minimal', label: 'Minimaliste', icon: <HiOutlineMenuAlt1 className="w-4 h-4" /> },
    { value: 'prominent', label: 'Proéminent', icon: <HiOutlineMenuAlt3 className="w-4 h-4" /> }
  ];
  
  // Options disponibles pour les styles de footer
  const footerStyleOptions = [
    { value: 'simple', label: 'Simple', icon: <HiChevronDown className="w-4 h-4" /> },
    { value: 'detailed', label: 'Détaillé', icon: <HiOutlineViewGrid className="w-4 h-4" /> },
    { value: 'minimal', label: 'Minimaliste', icon: <HiOutlineMenuAlt1 className="w-4 h-4" /> }
  ];
  
  // Options disponibles pour les positions de navigation
  const navigationPositionOptions = [
    { value: 'top', label: 'En haut' },
    { value: 'left', label: 'À gauche' },
    { value: 'right', label: 'À droite' }
  ];
  
  // Options disponibles pour les largeurs de conteneur
  const containerWidthOptions = [
    { value: 'max-w-4xl', label: 'Étroit', width: 65 },
    { value: 'max-w-5xl', label: 'Standard', width: 80 },
    { value: 'max-w-6xl', label: 'Large', width: 95 },
    { value: 'max-w-7xl', label: 'Très large', width: 100 }
  ];
  
  // Gestion du changement de mise en page
  const handleLayoutChange = (property, value) => {
    onChange({
      ...safeLayout,
      [property]: value
    });
  };

  return (
    <div className="space-y-6">
      <h3 className="text-base font-medium text-gray-800">Structure de la page</h3>
      
      {/* Largeur du contenu */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">Largeur du contenu</label>
        <div className="flex flex-col space-y-2">
          {containerWidthOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`
                flex items-center justify-between p-3 border rounded-md transition-colors
                ${(safeLayout.containerWidth || 'max-w-6xl') === option.value 
                  ? 'bg-blue-50 border-blue-500 text-blue-700' 
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'}
              `}
              onClick={() => handleLayoutChange('containerWidth', option.value)}
            >
              <span>{option.label}</span>
              <div className="w-24 bg-gray-200 h-2 rounded">
                <div 
                  className="bg-blue-500 h-2 rounded" 
                  style={{ width: `${option.width}%` }}
                ></div>
              </div>
            </button>
          ))}
        </div>
      </div>
      
      {/* Style de l'en-tête */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">Style de l'en-tête</label>
        <div className="grid grid-cols-2 gap-2">
          {headerStyleOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`
                flex items-center justify-center space-x-2 p-3 border rounded-md transition-colors
                ${(safeLayout.headerStyle || 'standard') === option.value 
                  ? 'bg-blue-50 border-blue-500 text-blue-700' 
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'}
              `}
              onClick={() => handleLayoutChange('headerStyle', option.value)}
            >
              {option.icon}
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      </div>
      
      {/* Position de la navigation */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">Position de la navigation</label>
        <div className="grid grid-cols-3 gap-2">
          {navigationPositionOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`
                p-3 border rounded-md text-center transition-colors
                ${(safeLayout.navigationPosition || 'top') === option.value 
                  ? 'bg-blue-50 border-blue-500 text-blue-700' 
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'}
              `}
              onClick={() => handleLayoutChange('navigationPosition', option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="mt-2 p-3 border rounded-md bg-gray-50">
          <div className="flex items-center text-sm text-gray-600">
            <HiOutlineTemplate className="w-5 h-5 mr-2" />
            <span>
              Prévisualisation disponible dans l'aperçu.
            </span>
          </div>
        </div>
      </div>
      
      {/* Style du pied de page */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">Style du pied de page</label>
        <div className="grid grid-cols-3 gap-2">
          {footerStyleOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`
                flex flex-col items-center justify-center space-y-1 p-3 border rounded-md transition-colors
                ${(safeLayout.footerStyle || 'simple') === option.value 
                  ? 'bg-blue-50 border-blue-500 text-blue-700' 
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'}
              `}
              onClick={() => handleLayoutChange('footerStyle', option.value)}
            >
              {option.icon}
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
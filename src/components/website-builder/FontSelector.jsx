// src/components/website-builder/FontSelector.jsx - Corrigé
import React from 'react';

export default function FontSelector({ typography = {}, onChange }) {
  // Garantir que typography est toujours un objet
  const safeTypography = typography || {};
  
  // Options de polices disponibles
  const fontOptions = {
    heading: [
      { value: 'font-serif', label: 'Serif' },
      { value: 'font-sans', label: 'Sans Serif' },
      { value: 'font-mono', label: 'Monospace' },
      { value: 'font-PlayfairDisplay', label: 'Playfair Display' },
      { value: 'font-Merriweather', label: 'Merriweather' },
      { value: 'font-Montserrat', label: 'Montserrat' }
    ],
    body: [
      { value: 'font-sans', label: 'Sans Serif' },
      { value: 'font-serif', label: 'Serif' },
      { value: 'font-mono', label: 'Monospace' },
      { value: 'font-OpenSans', label: 'Open Sans' },
      { value: 'font-Roboto', label: 'Roboto' },
      { value: 'font-Lato', label: 'Lato' }
    ]
  };
  
  // Options pour les variantes de poids de police
  const fontWeightOptions = [
    { value: 'font-normal', label: 'Normal' },
    { value: 'font-medium', label: 'Medium' },
    { value: 'font-semibold', label: 'Semi-bold' },
    { value: 'font-bold', label: 'Bold' }
  ];
  
  // Options pour les tailles de police
  const fontSizeOptions = {
    headingSize: [
      { value: '24', label: 'Petit' },
      { value: '28', label: 'Moyen' },
      { value: '32', label: 'Grand' },
      { value: '36', label: 'Très grand' }
    ],
    bodySize: [
      { value: '14', label: 'Petit' },
      { value: '16', label: 'Moyen' },
      { value: '18', label: 'Grand' },
      { value: '20', label: 'Très grand' }
    ]
  };
  
  // Gestion du changement de police
  const handleFontChange = (property, value) => {
    onChange({
      ...safeTypography,
      [property]: value
    });
  };
  
  // Gestion du changement de taille
  const handleSizeChange = (property, value) => {
    onChange({
      ...safeTypography,
      fontSizes: {
        ...(safeTypography.fontSizes || {}),
        [property]: value
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Polices de titres */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Police des titres</label>
        <div className="relative">
          <select
            value={safeTypography.headingFont || 'font-serif'}
            onChange={(e) => handleFontChange('headingFont', e.target.value)}
            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
          >
            {fontOptions.heading.map((font) => (
              <option key={font.value} value={font.value}>
                {font.label}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-1 p-2 border rounded bg-white">
          <p className={`${safeTypography.headingFont || 'font-serif'} text-lg`} style={{fontSize: `${safeTypography.fontSizes?.headingSize || 28}px`}}>
            Exemple de titre avec cette police
          </p>
        </div>
      </div>
      
      {/* Poids de police des titres */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Poids des titres</label>
        <div className="grid grid-cols-4 gap-2">
          {fontWeightOptions.map((weight) => (
            <button
              key={weight.value}
              type="button"
              className={`
                px-3 py-2 border rounded-md text-sm text-center transition-colors
                ${(safeTypography.headingWeight || 'font-bold') === weight.value 
                  ? 'bg-blue-100 border-blue-500 text-blue-700' 
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'}
              `}
              onClick={() => handleFontChange('headingWeight', weight.value)}
            >
              {weight.label}
            </button>
          ))}
        </div>
      </div>
      
      {/* Taille des titres */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Taille des titres</label>
        <div className="flex items-center space-x-4">
          <input
            type="range"
            min="20"
            max="40"
            step="2"
            value={safeTypography.fontSizes?.headingSize || 28}
            onChange={(e) => handleSizeChange('headingSize', e.target.value)}
            className="flex-1"
          />
          <span className="text-sm text-gray-500 w-10 text-center">
            {safeTypography.fontSizes?.headingSize || 28}px
          </span>
        </div>
      </div>
      
      {/* Police du corps de texte */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Police du texte</label>
        <div className="relative">
          <select
            value={safeTypography.bodyFont || 'font-sans'}
            onChange={(e) => handleFontChange('bodyFont', e.target.value)}
            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
          >
            {fontOptions.body.map((font) => (
              <option key={font.value} value={font.value}>
                {font.label}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-1 p-2 border rounded bg-white">
          <p className={`${safeTypography.bodyFont || 'font-sans'}`} style={{fontSize: `${safeTypography.fontSizes?.bodySize || 16}px`}}>
            Exemple de texte avec cette police. Un bon choix de police améliore la lisibilité et l'expérience utilisateur pour vos visiteurs.
          </p>
        </div>
      </div>
      
      {/* Taille du corps de texte */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Taille du texte</label>
        <div className="flex items-center space-x-4">
          <input
            type="range"
            min="12"
            max="24"
            step="1"
            value={safeTypography.fontSizes?.bodySize || 16}
            onChange={(e) => handleSizeChange('bodySize', e.target.value)}
            className="flex-1"
          />
          <span className="text-sm text-gray-500 w-10 text-center">
            {safeTypography.fontSizes?.bodySize || 16}px
          </span>
        </div>
      </div>
    </div>
  );
}
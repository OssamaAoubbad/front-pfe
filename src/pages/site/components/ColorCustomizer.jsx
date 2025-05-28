// src/components/site-builder/ColorCustomizer.jsx
import React, { useState } from 'react';
import { HiOutlineColorSwatch } from 'react-icons/hi';

const ColorCustomizer = ({ siteSettings, onSettingsChange }) => {
  const [activeColorType, setActiveColorType] = useState('primary');
  const [showColorPicker, setShowColorPicker] = useState(false);

  const colorTypes = [
    { 
      id: 'primary', 
      label: 'Couleur Principale', 
      description: 'Boutons, liens, accents',
      current: siteSettings?.colorScheme?.primaryColor || '#3B82F6'
    },
    { 
      id: 'secondary', 
      label: 'Couleur Secondaire', 
      description: 'Textes secondaires, bordures',
      current: siteSettings?.colorScheme?.secondaryColor || '#6B7280'
    },
    { 
      id: 'accent', 
      label: 'Couleur d\'Accent', 
      description: 'Éléments de mise en valeur',
      current: siteSettings?.colorScheme?.accent || '#10B981'
    },
    
    { 
      id: 'background', 
      label: 'Arrière-plan', 
      description: 'Couleur de fond principal',
      current: siteSettings?.colorScheme?.background || '#FFFFFF'
    }
  ];

  const presetColorSchemes = [
    {
      name: 'Bleu Académique',
      colors: {
        primaryColor: '#1E40AF',
        secondaryColor: '#6B7280',
        accent: '#059669',
        background: '#FFFFFF',
        text: '#1F2937'
      }
    },
    {
      name: 'Moderne Indigo',
      colors: {
        primaryColor: '#4F46E5',
        secondaryColor: '#0EA5E9',
        accent: '#F59E0B',
        background: '#FFFFFF',
        text: '#1F2937'
      }
    },
    {
      name: 'Minimaliste',
      colors: {
        primaryColor: '#18181B',
        secondaryColor: '#71717A',
        accent: '#EF4444',
        background: '#FFFFFF',
        text: '#09090B'
      }
    },
    {
      name: 'Professionnel',
      colors: {
        primaryColor: '#1E40AF',
        secondaryColor: '#374151',
        accent: '#DC2626',
        background: '#F9FAFB',
        text: '#111827'
      }
    }
  ];

  const handleColorChange = (colorType, color) => {
    const newColorScheme = {
      ...siteSettings?.colorScheme,
      [colorType]: color
    };
    
    onSettingsChange({
      ...siteSettings,
      colorScheme: newColorScheme
    });
  };

  const applyColorScheme = (scheme) => {
    onSettingsChange({
      ...siteSettings,
      colorScheme: scheme.colors
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <HiOutlineColorSwatch className="w-5 h-5 mr-2 text-blue-600" />
          Personnalisation des Couleurs
        </h3>
        <p className="text-sm text-gray-600">
          Personnalisez les couleurs pour refléter votre identité
        </p>
      </div>

      {/* Schémas de couleurs prédéfinis */}
      <div>
        <h4 className="font-medium text-gray-800 mb-3">Schémas Prédéfinis</h4>
        <div className="grid grid-cols-1 gap-3">
          {presetColorSchemes.map((scheme, index) => (
            <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
              <div className="flex items-center space-x-3">
                <div className="flex space-x-1">
                  <div 
                    className="w-4 h-4 rounded-full border border-gray-300"
                    style={{ backgroundColor: scheme.colors.primaryColor }}
                  />
                  <div 
                    className="w-4 h-4 rounded-full border border-gray-300"
                    style={{ backgroundColor: scheme.colors.secondaryColor }}
                  />
                  <div 
                    className="w-4 h-4 rounded-full border border-gray-300"
                    style={{ backgroundColor: scheme.colors.accent }}
                  />
                </div>
                <span className="font-medium text-gray-700">{scheme.name}</span>
              </div>
              <button
                onClick={() => applyColorScheme(scheme)}
                className="px-3 py-1 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 text-sm"
              >
                Appliquer
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Personnalisation individuelle */}
      <div>
        <h4 className="font-medium text-gray-800 mb-3">Personnalisation Avancée</h4>
        <div className="space-y-4">
          {colorTypes.map(colorType => (
            <div key={colorType.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center space-x-3">
                <div 
                  className="w-8 h-8 rounded-lg border-2 border-gray-300 cursor-pointer hover:scale-110 transition-transform"
                  style={{ backgroundColor: colorType.current }}
                  onClick={() => {
                    setActiveColorType(colorType.id);
                    setShowColorPicker(true);
                  }}
                />
                <div>
                  <div className="font-medium text-gray-800">{colorType.label}</div>
                  <div className="text-sm text-gray-500">{colorType.description}</div>
                </div>
              </div>
              <div className="text-sm font-mono text-gray-600">
                {colorType.current}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Aperçu en temps réel */}
      <div>
        <h4 className="font-medium text-gray-800 mb-3">Aperçu</h4>
        <div className="border border-gray-200 rounded-lg p-4 bg-white">
          <LiveColorPreview colorScheme={siteSettings?.colorScheme} />
        </div>
      </div>
    </div>
  );
};

// Composant d'aperçu en temps réel
const LiveColorPreview = ({ colorScheme }) => {
  const colors = {
    primary: colorScheme?.primaryColor || '#3B82F6',
    secondary: colorScheme?.secondaryColor || '#6B7280',
    accent: colorScheme?.accent || '#10B981',
    background: colorScheme?.background || '#FFFFFF',
    text: colorScheme?.text || '#1F2937'
  };

  return (
    <div 
      className="p-4 rounded-lg border"
      style={{ 
        backgroundColor: colors.background,
        color: colors.text,
        borderColor: colors.secondary + '40'
      }}
    >
      <h3 
        className="text-lg font-bold mb-2"
        style={{ color: colors.primary }}
      >
        Dr. Jean Dupont
      </h3>
      <p className="text-sm mb-4" style={{ color: colors.secondary }}>
        Enseignant-Chercheur en Informatique
      </p>
      
      <div className="flex space-x-2 mb-3">
        <button 
          className="px-3 py-1 rounded text-white text-sm"
          style={{ backgroundColor: colors.primary }}
        >
          Publications
        </button>
        <button 
          className="px-3 py-1 rounded text-sm border"
          style={{ 
            borderColor: colors.secondary,
            color: colors.secondary 
          }}
        >
          Cours
        </button>
      </div>
      
      <div 
        className="text-xs px-2 py-1 rounded inline-block"
        style={{ 
          backgroundColor: colors.accent + '20',
          color: colors.accent 
        }}
      >
        Recherche Active
      </div>
    </div>
  );
};

export default ColorCustomizer;
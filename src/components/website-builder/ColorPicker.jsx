// src/components/website-builder/ColorPicker.jsx
import React, { useState } from 'react';
import { HiOutlineRefresh } from 'react-icons/hi';

export default function ColorPicker({ colors, onChange }) {
  const [activeColorType, setActiveColorType] = useState(null);
  
  // Couleurs prédéfinies pour les palettes académiques
  const presetPalettes = [
    {
      name: 'Classique Universitaire',
      colors: {
        primary: '#1D3557',
        secondary: '#457B9D',
        background: '#F1FAEE',
        text: '#1D3557',
        accent: '#E63946'
      }
    },
    {
      name: 'Recherche Moderne',
      colors: {
        primary: '#004E89',
        secondary: '#1A659E',
        background: '#EFEFEF',
        text: '#333333',
        accent: '#FF6B35'
      }
    },
    {
      name: 'Scientifique',
      colors: {
        primary: '#3A5A40',
        secondary: '#588157',
        background: '#FEFAE0',
        text: '#283618',
        accent: '#BC6C25'
      }
    },
    {
      name: 'Publication',
      colors: {
        primary: '#5E548E',
        secondary: '#9F86C0',
        background: '#FCFCFC',
        text: '#231942',
        accent: '#E0B1CB'
      }
    }
  ];

  // Gestion du changement de couleur
  const handleColorChange = (type, value) => {
    onChange({
      ...colors,
      [type]: value
    });
  };
  
  // Appliquer une palette prédéfinie complète
  const applyColorPalette = (palette) => {
    onChange(palette.colors);
  };
  
  // Générer une palette de couleurs aléatoire mais harmonieuse
  const generateRandomPalette = () => {
    // Fonction pour générer une couleur aléatoire dans le format hexadécimal
    const getRandomColor = () => {
      return '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    };
    
    // Générer une couleur primaire aléatoire
    const primaryColor = getRandomColor();
    
    // Créer des variations pour les autres couleurs
    const secondaryColor = getRandomColor();
    const accentColor = getRandomColor();
    
    // Garder des couleurs de fond et de texte plus neutres
    const backgroundColor = '#FFFFFF';
    const textColor = '#333333';
    
    // Appliquer la nouvelle palette
    onChange({
      primary: primaryColor,
      secondary: secondaryColor,
      background: backgroundColor,
      text: textColor,
      accent: accentColor
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between">
        <h4 className="text-sm font-medium text-gray-700">Palette de couleurs</h4>
        <button
          onClick={generateRandomPalette}
          className="text-xs flex items-center text-gray-600 hover:text-blue-600"
        >
          <HiOutlineRefresh className="w-4 h-4 mr-1" />
          Générer palette
        </button>
      </div>
      
      {/* Prévisualisation des couleurs actuelles */}
      <div className="grid grid-cols-5 gap-2">
        {Object.entries(colors).map(([type, value]) => (
          <button
            key={type}
            className={`
              relative h-12 rounded-md transition-all
              ${activeColorType === type ? 'ring-2 ring-blue-400' : 'ring-1 ring-gray-200'}
            `}
            style={{ backgroundColor: value }}
            onClick={() => setActiveColorType(type === activeColorType ? null : type)}
          >
            <span className="absolute inset-x-0 bottom-0 bg-black bg-opacity-60 text-white text-xs py-1 text-center rounded-b-md">
              {type}
            </span>
          </button>
        ))}
      </div>
      
      {/* Sélecteur de couleur active */}
      {activeColorType && (
        <div className="p-3 border rounded-md bg-gray-50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium capitalize">{activeColorType}</span>
            <span className="text-xs text-gray-500">{colors[activeColorType]}</span>
          </div>
          <input
            type="color"
            value={colors[activeColorType]}
            onChange={(e) => handleColorChange(activeColorType, e.target.value)}
            className="w-full h-8 cursor-pointer rounded overflow-hidden"
          />
        </div>
      )}
      
      {/* Palettes prédéfinies */}
      <div className="mt-6">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Palettes prédéfinies</h4>
        <div className="space-y-2">
          {presetPalettes.map((palette, index) => (
            <button
              key={index}
              className="w-full p-2 border rounded-md hover:bg-gray-50 transition-colors flex items-center"
              onClick={() => applyColorPalette(palette)}
            >
              <div className="flex space-x-1 mr-2">
                {Object.values(palette.colors).map((color, idx) => (
                  <div
                    key={idx}
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: color }}
                  ></div>
                ))}
              </div>
              <span className="text-sm">{palette.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
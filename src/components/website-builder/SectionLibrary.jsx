// src/components/website-builder/SectionLibrary.jsx
import React from 'react';
import { 
  HiOutlineDocumentText, 
  HiOutlinePaperClip, 
  HiOutlineUser, 
  HiOutlineAcademicCap,
  HiOutlineCollection,
  HiOutlinePhotograph,
  HiOutlineCalendar,
  HiOutlineChartBar,
  HiPlus
} from 'react-icons/hi';

export default function SectionLibrary({ onSelectSection }) {
  // Types de sections disponibles
  const sectionTypes = [
    { 
      id: 'hero', 
      name: 'Héro', 
      description: 'Section d\'introduction avec titre et description principale',
      icon: <HiOutlineAcademicCap className="w-6 h-6" /> 
    },
    { 
      id: 'about', 
      name: 'À propos', 
      description: 'Présentation détaillée avec biographie et informations de contact',
      icon: <HiOutlineUser className="w-6 h-6" /> 
    },
    { 
      id: 'publications', 
      name: 'Publications', 
      description: 'Liste de vos publications académiques avec filtres',
      icon: <HiOutlineDocumentText className="w-6 h-6" /> 
    },
    { 
      id: 'courses', 
      name: 'Cours', 
      description: 'Présentation des cours que vous enseignez',
      icon: <HiOutlinePaperClip className="w-6 h-6" /> 
    },
    { 
      id: 'research', 
      name: 'Recherche', 
      description: 'Vos projets et axes de recherche actuels',
      icon: <HiOutlineChartBar className="w-6 h-6" /> 
    },
    { 
      id: 'gallery', 
      name: 'Galerie', 
      description: 'Galerie d\'images pour présenter vos travaux visuels',
      icon: <HiOutlinePhotograph className="w-6 h-6" /> 
    },
    { 
      id: 'events', 
      name: 'Événements', 
      description: 'Conférences et événements à venir',
      icon: <HiOutlineCalendar className="w-6 h-6" /> 
    },
    { 
      id: 'custom', 
      name: 'Personnalisée', 
      description: 'Section entièrement personnalisable pour vos besoins spécifiques',
      icon: <HiOutlineCollection className="w-6 h-6" /> 
    }
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-gray-900">Bibliothèque de sections</h3>
      <p className="text-sm text-gray-500">
        Sélectionnez un type de section à ajouter à votre site.
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
        {sectionTypes.map((type) => (
          <button
            key={type.id}
            className="border rounded-lg p-4 text-left hover:border-blue-500 hover:bg-blue-50 transition-colors"
            onClick={() => onSelectSection(type.id)}
          >
            <div className="flex items-center mb-2">
              <div className="text-blue-600 mr-2">
                {type.icon}
              </div>
              <h4 className="font-medium">{type.name}</h4>
            </div>
            <p className="text-xs text-gray-500 mb-3">
              {type.description}
            </p>
            <div className="flex justify-end">
              <div className="flex items-center text-blue-600 text-sm">
                <HiPlus className="w-4 h-4 mr-1" />
                <span>Ajouter</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
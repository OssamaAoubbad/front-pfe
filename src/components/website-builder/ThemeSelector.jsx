// src/components/website-builder/ThemeSelector.jsx
import React, { useState, useEffect } from 'react';
import siteService from '../../services/api/site.service';
import { HiCheck, HiOutlineInformationCircle } from 'react-icons/hi';

export default function ThemeSelector({ selectedTheme, onChange }) {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Charger les templates disponibles
  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        setLoading(true);
        const response = await siteService.getTemplates();
        setTemplates(response.data || defaultTemplates);
      } catch (err) {
        console.error('Erreur lors du chargement des templates:', err);
        setError('Impossible de charger les templates');
        setTemplates(defaultTemplates);
      } finally {
        setLoading(false);
      }
    };
    
    fetchTemplates();
  }, []);
  
  // Template de secours en cas d'erreur API
  const defaultTemplates = [
    {
      id: 'academic',
      name: 'Académique',
      description: 'Design professionnel pour les chercheurs et universitaires',
      thumbnail: '/templates/academic-thumb.jpg',
      features: ['Design minimaliste', 'Focus sur les publications', 'Profil académique complet']
    },
    {
      id: 'modern',
      name: 'Moderne',
      description: 'Style contemporain avec mise en page dynamique',
      thumbnail: '/templates/modern-thumb.jpg',
      features: ['Animation subtile', 'Design épuré', 'Présentation visuelle des projets']
    },
    {
      id: 'classic',
      name: 'Classique',
      description: 'Look traditionnel pour un site académique formel',
      thumbnail: '/templates/classic-thumb.jpg',
      features: ['Organisation claire', 'Navigation simple', 'Style institutionnel']
    },
    {
      id: 'minimal',
      name: 'Minimaliste',
      description: 'Design simplifié mettant l\'accent sur le contenu',
      thumbnail: '/templates/minimal-thumb.jpg',
      features: ['Typographie élégante', 'Navigation réduite', 'Focus sur le contenu']
    }
  ];
  
  if (loading) {
    return (
      <div className="p-4 text-center">
        <div className="animate-spin inline-block w-6 h-6 border-2 border-gray-300 border-t-blue-600 rounded-full"></div>
        <p className="mt-2 text-sm text-gray-500">Chargement des thèmes...</p>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="p-4 bg-red-50 text-red-600 rounded-md text-sm">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-gray-800">Sélectionner un thème</h3>
        <div className="group relative">
          <button className="text-gray-400 hover:text-gray-600">
            <HiOutlineInformationCircle className="w-5 h-5" />
          </button>
          <div className="absolute right-0 w-64 p-2 bg-gray-800 text-white text-xs rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity z-10">
            Le thème définit l'apparence générale de votre site. Vous pourrez personnaliser les couleurs et polices ensuite.
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {templates.map(template => (
          <div 
            key={template.id}
            className={`
              relative rounded-lg border overflow-hidden cursor-pointer transition-all
              ${selectedTheme === template.id 
                ? 'border-blue-500 ring-2 ring-blue-200' 
                : 'border-gray-200 hover:border-gray-300'
              }
            `}
            onClick={() => onChange(template.id)}
          >
            {/* Image du template */}
            <div className="aspect-w-16 aspect-h-9 bg-gray-100">
              {template.thumbnail ? (
                <img 
                  src={template.thumbnail} 
                  alt={template.name} 
                  className="object-cover w-full h-full"
                />
              ) : (
                <div className="flex items-center justify-center h-full bg-gray-200">
                  <span className="text-gray-500 text-sm">{template.name}</span>
                </div>
              )}
            </div>
            
            {/* Badge de sélection */}
            {selectedTheme === template.id && (
              <div className="absolute top-2 right-2 bg-blue-500 text-white rounded-full p-1">
                <HiCheck className="w-4 h-4" />
              </div>
            )}
            
            {/* Information sur le template */}
            <div className="p-3">
              <h4 className="font-medium text-gray-800">{template.name}</h4>
              <p className="text-xs text-gray-500 mt-1">{template.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
// src/components/site-builder/TemplateGallery.jsx
import React, { useState } from 'react';
import { HiOutlineTemplate, HiOutlineEye, HiOutlineCheck, HiOutlineStar, HiOutlineHeart } from 'react-icons/hi';
import TemplateCard from './TemplateCard';
import TemplatePreviewModal from './TemplatePreviewModal';

const TemplateGallery = ({ templates, selectedTemplate, onTemplateSelect }) => {
  const [previewTemplate, setPreviewTemplate] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');

  const templateCategories = [
    { id: 'all', name: 'Tous', icon: '🎨' },
    { id: 'academic', name: 'Académique', icon: '🎓' },
    { id: 'research', name: 'Recherche', icon: '🔬' },
    { id: 'teaching', name: 'Enseignement', icon: '📚' },
    { id: 'modern', name: 'Moderne', icon: '✨' }
  ];

  const getDefaultTemplates = () => [
    {
      id: 'academic-modern',
      name: 'Académique Moderne',
      code: 'academic',
      description: 'Design contemporain adapté aux enseignants-chercheurs avec sections optimisées pour la recherche.',
      category: 'academic',
      features: 'Responsive, SEO, Publications, Cours',
      isPopular: true,
      defaultColorScheme: {
        primaryColor: '#1E40AF',
        secondaryColor: '#6B7280',
        accent: '#059669',
        background: '#FFFFFF',
        text: '#1F2937'
      }
    },
    {
      id: 'research-pro',
      name: 'Recherche Professionnelle',
      code: 'modern',
      description: 'Template axé sur la mise en valeur des travaux de recherche et publications scientifiques.',
      category: 'research',
      features: 'Métriques, Collaborations, Timeline',
      isPopular: false,
      defaultColorScheme: {
        primaryColor: '#4F46E5',
        secondaryColor: '#0EA5E9',
        accent: '#F59E0B',
        background: '#FFFFFF',
        text: '#1F2937'
      }
    },
    {
      id: 'teaching-focus',
      name: 'Focus Enseignement',
      code: 'minimal',
      description: 'Design épuré mettant l\'accent sur les activités pédagogiques et les ressources étudiantes.',
      category: 'teaching',
      features: 'Ressources, Planning, Contact',
      isPopular: false,
      defaultColorScheme: {
        primaryColor: '#18181B',
        secondaryColor: '#71717A',
        accent: '#EF4444',
        background: '#FFFFFF',
        text: '#09090B'
      }
    },
    {
      id: 'corporate-style',
      name: 'Style Corporate',
      code: 'professional',
      description: 'Apparence professionnelle pour les profils mixtes académique-entreprise.',
      category: 'modern',
      features: 'Portfolio, Consulting, Expertise',
      isPremium: true,
      defaultColorScheme: {
        primaryColor: '#1E40AF',
        secondaryColor: '#374151',
        accent: '#DC2626',
        background: '#F9FAFB',
        text: '#111827'
      }
    }
  ];

  const allTemplates = templates.length > 0 ? templates : getDefaultTemplates();
  const filteredTemplates = allTemplates.filter(template => 
    filterCategory === 'all' || template.category === filterCategory
  );

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <HiOutlineTemplate className="w-5 h-5 mr-2 text-blue-600" />
          Templates Professionnels
        </h3>
        <p className="text-sm text-gray-600">
          Choisissez un design adapté à votre profil académique
        </p>
      </div>

      {/* Filtres par catégorie */}
      <div className="flex flex-wrap gap-2">
        {templateCategories.map(category => (
          <button
            key={category.id}
            onClick={() => setFilterCategory(category.id)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              filterCategory === category.id
                ? 'bg-blue-100 text-blue-700 border-2 border-blue-300'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border-2 border-transparent'
            }`}
          >
            <span className="mr-2">{category.icon}</span>
            {category.name}
          </button>
        ))}
      </div>

      {/* Galerie de templates */}
      <div className="grid grid-cols-1 gap-4">
        {filteredTemplates.length > 0 ? (
          filteredTemplates.map(template => (
            <TemplateCard
              key={template.id}
              template={template}
              isSelected={selectedTemplate === template.code}
              onSelect={() => onTemplateSelect(template)}
              onPreview={() => setPreviewTemplate(template)}
            />
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            <HiOutlineTemplate className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>Aucun template trouvé pour cette catégorie</p>
          </div>
        )}
      </div>

      {/* Modal de prévisualisation */}
      {previewTemplate && (
        <TemplatePreviewModal
          template={previewTemplate}
          onClose={() => setPreviewTemplate(null)}
          onSelect={() => {
            onTemplateSelect(previewTemplate);
            setPreviewTemplate(null);
          }}
        />
      )}
    </div>
  );
};

export default TemplateGallery;
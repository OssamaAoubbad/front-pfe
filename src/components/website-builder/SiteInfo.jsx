// src/components/website-builder/SiteInfo.jsx
import React from 'react';
import { HiOutlineGlobe, HiOutlineInformationCircle } from 'react-icons/hi';

export default function SiteInfo({ siteInfo, onChange }) {
  // Gérer le changement des champs
  const handleFieldChange = (field, value) => {
    onChange({
      [field]: value
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <HiOutlineGlobe className="w-5 h-5 text-blue-600" />
        <h3 className="text-base font-medium text-gray-800">Informations du site</h3>
      </div>
      
      <div className="space-y-4">
        {/* Titre du site */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="site-title" className="block text-sm font-medium text-gray-700">
              Titre du site
            </label>
            <div className="group relative">
              <button className="text-gray-400 hover:text-gray-600">
                <HiOutlineInformationCircle className="w-4 h-4" />
              </button>
              <div className="absolute right-0 w-64 p-2 bg-gray-800 text-white text-xs rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity z-10">
                Le titre principal de votre site, affiché dans l'onglet du navigateur et en haut de la page.
              </div>
            </div>
          </div>
          <input
            id="site-title"
            type="text"
            value={siteInfo.title || ''}
            onChange={(e) => handleFieldChange('siteTitle', e.target.value)}
            placeholder="Ex: Dr. Jean Dupont - Enseignant-Chercheur"
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
        </div>
        
        {/* Description du site */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="site-description" className="block text-sm font-medium text-gray-700">
              Description du site
            </label>
            <div className="group relative">
              <button className="text-gray-400 hover:text-gray-600">
                <HiOutlineInformationCircle className="w-4 h-4" />
              </button>
              <div className="absolute right-0 w-64 p-2 bg-gray-800 text-white text-xs rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity z-10">
                Une courte description utilisée par les moteurs de recherche. Elle n'est pas directement visible sur votre site.
              </div>
            </div>
          </div>
          <textarea
            id="site-description"
            value={siteInfo.description || ''}
            onChange={(e) => handleFieldChange('siteDescription', e.target.value)}
            placeholder="Ex: Site personnel de Jean Dupont, Professeur en informatique à l'Université Cadi Ayyad, spécialisé en intelligence artificielle et apprentissage automatique."
            rows="3"
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
          <p className="text-xs text-gray-500 mt-1">
            Caractères: {siteInfo.description?.length || 0}/160 
            {(siteInfo.description?.length || 0) > 160 && (
              <span className="text-red-500"> (trop long pour un résultat optimal)</span>
            )}
          </p>
        </div>
        
        {/* URL du site */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium text-gray-700">
              URL du site
            </label>
            <div className="group relative">
              <button className="text-gray-400 hover:text-gray-600">
                <HiOutlineInformationCircle className="w-4 h-4" />
              </button>
              <div className="absolute right-0 w-64 p-2 bg-gray-800 text-white text-xs rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity z-10">
                L'URL de votre site est générée automatiquement à partir du titre. Pour la personnaliser, modifiez le titre du site.
              </div>
            </div>
          </div>
          <div className="flex items-center px-3 py-2 bg-gray-100 rounded-md text-sm text-gray-700">
            <span className="mr-1">{window.location.origin}/</span>
            <span className="font-medium">
              {siteInfo.title 
                ? siteInfo.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') 
                : 'votre-nom'}
            </span>
          </div>
        </div>
        
        {/* SEO et Métadonnées */}
        <div className="mt-6 p-4 bg-blue-50 rounded-md border border-blue-100">
          <h4 className="text-sm font-medium text-blue-800 mb-2">Optimisation pour les moteurs de recherche</h4>
          <p className="text-xs text-blue-700">
            Les informations que vous fournissez ici sont utilisées pour améliorer la visibilité de votre site sur les moteurs de recherche comme Google.
          </p>
          <div className="mt-3 p-3 bg-white rounded border border-blue-100">
            <div className="text-sm text-blue-900 font-medium truncate">
              {siteInfo.title || 'Titre de votre site'}
            </div>
            <div className="text-xs text-blue-700 truncate mt-1">
              {window.location.origin}/{siteInfo.title 
                ? siteInfo.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') 
                : 'votre-nom'}
            </div>
            <div className="text-xs text-gray-600 mt-1 line-clamp-2">
              {siteInfo.description || 'Description de votre site...'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
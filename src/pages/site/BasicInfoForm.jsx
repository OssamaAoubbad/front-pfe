// src/components/site-builder/BasicInfoForm.jsx
import React, { useState, useEffect } from 'react';
import { HiOutlineAdjustments } from 'react-icons/hi';

const BasicInfoForm = ({ siteSettings, onSettingsChange }) => {
  const [formData, setFormData] = useState({
    siteTitle: siteSettings?.siteTitle || '',
    siteDescription: siteSettings?.siteDescription || '',
    defaultLanguage: siteSettings?.defaultLanguage || 'fr',
    supportedLanguages: siteSettings?.supportedLanguages || ['fr']
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData({
      siteTitle: siteSettings?.siteTitle || '',
      siteDescription: siteSettings?.siteDescription || '',
      defaultLanguage: siteSettings?.defaultLanguage || 'fr',
      supportedLanguages: siteSettings?.supportedLanguages || ['fr']
    });
  }, [siteSettings]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.siteTitle.trim()) {
      newErrors.siteTitle = 'Le titre du site est obligatoire';
    } else if (formData.siteTitle.length < 3) {
      newErrors.siteTitle = 'Le titre doit contenir au moins 3 caractères';
    }

    if (!formData.siteDescription.trim()) {
      newErrors.siteDescription = 'La description est obligatoire';
    } else if (formData.siteDescription.length < 10) {
      newErrors.siteDescription = 'La description doit contenir au moins 10 caractères';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    const newFormData = { ...formData, [field]: value };
    setFormData(newFormData);
    
    // Validation en temps réel
    if (errors[field]) {
      const newErrors = { ...errors };
      delete newErrors[field];
      setErrors(newErrors);
    }
    
    // Mettre à jour les paramètres si valide
    if (validateForm()) {
      onSettingsChange(newFormData);
    }
  };

  const languages = [
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ar', name: 'العربية', flag: '🇲🇦' },
    { code: 'es', name: 'Español', flag: '🇪🇸' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <HiOutlineAdjustments className="w-5 h-5 mr-2 text-blue-600" />
          Informations Générales
        </h3>
      </div>

      {/* Titre du site */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Titre du site *
        </label>
        <input
          type="text"
          value={formData.siteTitle}
          onChange={(e) => handleChange('siteTitle', e.target.value)}
          placeholder="Ex: Dr. Jean Dupont - Enseignant-Chercheur"
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
            errors.siteTitle ? 'border-red-300' : 'border-gray-300'
          }`}
        />
        {errors.siteTitle && (
          <p className="mt-1 text-sm text-red-600">{errors.siteTitle}</p>
        )}
        <p className="mt-1 text-xs text-gray-500">
          Apparaîtra dans l'onglet du navigateur et les résultats de recherche
        </p>
      </div>

      {/* Description du site */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description du site *
        </label>
        <textarea
          value={formData.siteDescription}
          onChange={(e) => handleChange('siteDescription', e.target.value)}
          placeholder="Décrivez votre expertise, vos domaines de recherche et votre approche pédagogique..."
          rows={4}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none ${
            errors.siteDescription ? 'border-red-300' : 'border-gray-300'
          }`}
        />
        {errors.siteDescription && (
          <p className="mt-1 text-sm text-red-600">{errors.siteDescription}</p>
        )}
        <div className="flex justify-between mt-1">
          <p className="text-xs text-gray-500">
            Utilisée pour les métadonnées SEO
          </p>
          <p className="text-xs text-gray-400">
            {formData.siteDescription.length}/500
          </p>
        </div>
      </div>

      {/* Langues */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Langues du site
        </label>
        
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-2">
              Langue principale
            </label>
            <select
              value={formData.defaultLanguage}
              onChange={(e) => handleChange('defaultLanguage', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-2">
              Langues supplémentaires (prochainement)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {languages.filter(lang => lang.code !== formData.defaultLanguage).map(lang => (
                <label key={lang.code} className="flex items-center p-2 border border-gray-200 rounded-md opacity-50">
                  <input type="checkbox" disabled className="mr-2" />
                  <span className="text-sm">{lang.flag} {lang.name}</span>
                </label>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-2">
              La gestion multilingue sera disponible dans une version future
            </p>
          </div>
        </div>
      </div>

      {/* Prévisualisation URL */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          URL de votre site
        </label>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">https://votre-domaine.com/</span>
          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded">
            {formData.siteTitle
              .toLowerCase()
              .replace(/[^a-z0-9\s]/g, '')
              .replace(/\s+/g, '-')
              .substring(0, 30) || 'nom-du-site'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BasicInfoForm;
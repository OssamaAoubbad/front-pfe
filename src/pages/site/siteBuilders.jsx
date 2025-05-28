// src/pages/SiteBuilder/index.jsx - Interface principale avec vrais composants
import React, { useState, useEffect } from 'react';
import { 
  HiOutlineSparkles, 
  HiOutlineTemplate,
  HiOutlineColorSwatch,
  HiOutlineEye,
  HiOutlineGlobe,
  HiOutlineSave,
  HiOutlineRefresh,
  HiOutlineDocumentText,
  HiOutlineCheckCircle,
  HiOutlineExclamation,
} from 'react-icons/hi';
import useSiteBuilder from '../../hooks/useSiteBuilder';

// ✅ IMPORTS DES VRAIS COMPOSANTS ÉTAPE 2
import BasicInfoForm from './BasicInfoForm';
import TemplateGallery from './components/TemplateGallery';
import ColorCustomizer from './components/ColorCustomizer';
import DesignArea from './components/DesignArea';

const SiteBuilderApp = () => {
  const [userId] = useState(() => JSON.parse(localStorage.getItem('user') || '{}').id);
  const [activeMode, setActiveMode] = useState('design'); // 'design' | 'ai' | 'preview'

  const {
    siteSettings,
    templates,
    formattedSiteData,
    loading,
    saving,
    publishing,
    generating,
    aiGenerating,
    error,
    success,
    hasUnsavedChanges,
    saveSiteSettings,
    publishSite,
    generateCompleteWebsite,
    regenerateSection,
    updateLocalSettings,
    clearMessages
  } = useSiteBuilder(userId);

  // Effets pour la gestion des messages
  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(clearMessages, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, success, clearMessages]);

  if (loading) {
    return <LoadingScreen />;
  }

  if (!userId) {
    return <ErrorScreen message="Utilisateur non connecté" />;
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header Principal */}
      <MainHeader 
        formattedSiteData={formattedSiteData}
        hasUnsavedChanges={hasUnsavedChanges}
        saving={saving}
        publishing={publishing}
        generating={generating}
        onSave={() => saveSiteSettings()}
        onPublish={() => publishSite()}
        onGenerateAI={() => generateCompleteWebsite({ template: 'academic', enhanceWithAI: true })}
      />

      {/* Messages de notification */}
      <NotificationBanner error={error} success={success} />

      {/* Navigation des modes */}
      <ModeNavigation activeMode={activeMode} setActiveMode={setActiveMode} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar 
          activeMode={activeMode}
          siteSettings={siteSettings}
          templates={templates}
          onSettingsChange={updateLocalSettings}
          onRegenerateSection={regenerateSection}
          aiGenerating={aiGenerating}
        />

        {/* Zone principale */}
        <MainContent 
          activeMode={activeMode}
          siteSettings={siteSettings}
          formattedSiteData={formattedSiteData}
        />
      </div>

      {/* Footer avec informations */}
      <Footer formattedSiteData={formattedSiteData} />
    </div>
  );
};

// ========================================
// COMPOSANTS PRINCIPAUX (inchangés)
// ========================================

const MainHeader = ({ 
  formattedSiteData, 
  hasUnsavedChanges, 
  saving, 
  publishing, 
  generating, 
  onSave, 
  onPublish, 
  onGenerateAI 
}) => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Informations du site */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <HiOutlineSparkles className="w-6 h-6 text-white" />
              </div>
              <div className="ml-4">
                <div className="flex items-center">
                  <h1 className="text-xl font-bold text-gray-900">
                    {formattedSiteData?.formattedTitle || 'Nouveau Site'}
                  </h1>
                  {hasUnsavedChanges && (
                    <span className="ml-3 px-2 py-1 text-xs font-medium bg-orange-100 text-orange-600 rounded-full">
                      Non sauvegardé
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  {formattedSiteData?.formattedDescription || 'Créez votre site académique professionnel'}
                </p>
              </div>
            </div>
          </div>

          {/* Actions principales */}
          <div className="flex items-center space-x-3">
            <ActionButton
              icon={<HiOutlineSparkles />}
              label="IA Auto"
              variant="ai"
              loading={generating}
              onClick={onGenerateAI}
              tooltip="Génération complète avec IA"
            />
            
            <ActionButton
              icon={<HiOutlineSave />}
              label="Sauvegarder"
              variant="secondary"
              loading={saving}
              onClick={onSave}
              disabled={!hasUnsavedChanges}
              tooltip="Sauvegarder les modifications"
            />
            
            <ActionButton
              icon={<HiOutlineEye />}
              label="Aperçu"
              variant="secondary"
              onClick={() => {/* TODO: Ouvrir aperçu */}}
              tooltip="Prévisualiser le site"
            />
            
            <ActionButton
              icon={<HiOutlineGlobe />}
              label="Publier"
              variant="primary"
              loading={publishing}
              onClick={onPublish}
              tooltip="Publier le site en ligne"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

const ModeNavigation = ({ activeMode, setActiveMode }) => {
  const modes = [
    { id: 'design', label: 'Design & Contenu', icon: <HiOutlineColorSwatch />, description: 'Personnalisez l\'apparence' },
    { id: 'ai', label: 'Assistant IA', icon: <HiOutlineSparkles />, description: 'Génération intelligente' },
    { id: 'preview', label: 'Aperçu', icon: <HiOutlineEye />, description: 'Prévisualisation temps réel' }
  ];

  return (
    <div className="bg-white border-b">
      <div className="px-6">
        <div className="flex space-x-1">
          {modes.map(mode => (
            <button
              key={mode.id}
              onClick={() => setActiveMode(mode.id)}
              className={`flex items-center px-6 py-4 text-sm font-medium border-b-2 transition-all duration-200 ${
                activeMode === mode.id
                  ? 'border-blue-500 text-blue-600 bg-blue-50'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span className="mr-3">{mode.icon}</span>
              <div className="text-left">
                <div className="font-medium">{mode.label}</div>
                <div className="text-xs text-gray-400">{mode.description}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const Sidebar = ({ activeMode, siteSettings, templates, onSettingsChange, onRegenerateSection, aiGenerating }) => {
  return (
    <div className="w-80 bg-white shadow-lg border-r flex flex-col">
      <div className="flex-1 overflow-y-auto">
        {activeMode === 'design' && (
          <DesignSidebar 
            siteSettings={siteSettings}
            templates={templates}
            onSettingsChange={onSettingsChange}
          />
        )}
        
        {activeMode === 'ai' && (
          <AISidebar 
            siteSettings={siteSettings}
            onRegenerateSection={onRegenerateSection}
            aiGenerating={aiGenerating}
          />
        )}
        
        {activeMode === 'preview' && (
          <PreviewSidebar siteSettings={siteSettings} />
        )}
      </div>
    </div>
  );
};

const MainContent = ({ activeMode, siteSettings, formattedSiteData }) => {
  return (
    <div className="flex-1 flex flex-col bg-gray-100">
      {activeMode === 'design' && (
        <DesignArea siteSettings={siteSettings} />
      )}
      
      {activeMode === 'ai' && (
        <AIWorkspace siteSettings={siteSettings} />
      )}
      
      {activeMode === 'preview' && (
        <PreviewArea siteSettings={siteSettings} />
      )}
    </div>
  );
};

// ========================================
// ✅ SIDEBAR DESIGN AVEC VRAIS COMPOSANTS
// ========================================

const DesignSidebar = ({ siteSettings, templates, onSettingsChange }) => {
  const [activeTab, setActiveTab] = useState('basic');

  const tabs = [
    { id: 'basic', label: 'Informations', icon: <HiOutlineDocumentText /> },
    { id: 'templates', label: 'Templates', icon: <HiOutlineTemplate /> },
    { id: 'colors', label: 'Couleurs', icon: <HiOutlineColorSwatch /> }
  ];

  // ✅ Fonction pour gérer la sélection de template
  const handleTemplateSelect = (template) => {
    onSettingsChange({
      ...siteSettings,
      template: template.code,
      colorScheme: template.defaultColorScheme || siteSettings?.colorScheme
    });
  };

  return (
    <div className="h-full flex flex-col">
      {/* Tabs */}
      <div className="flex border-b bg-gray-50">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 p-3 text-sm font-medium flex flex-col items-center justify-center transition-all ${
              activeTab === tab.id 
                ? 'bg-white text-blue-600 border-b-2 border-blue-500' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.icon}
            <span className="mt-1">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* ✅ CONTENU AVEC VRAIS COMPOSANTS */}
      <div className="flex-1 p-4 overflow-y-auto">
        {activeTab === 'basic' && (
          <BasicInfoForm 
            siteSettings={siteSettings} 
            onSettingsChange={onSettingsChange} 
          />
        )}
        
        {activeTab === 'templates' && (
          <TemplateGallery 
            templates={templates} 
            selectedTemplate={siteSettings?.template}
            onTemplateSelect={handleTemplateSelect}
          />
        )}
        
        {activeTab === 'colors' && (
          <ColorCustomizer 
            siteSettings={siteSettings} 
            onSettingsChange={onSettingsChange} 
          />
        )}
      </div>
    </div>
  );
};

const AISidebar = ({ siteSettings, onRegenerateSection, aiGenerating }) => {
  const sections = [
    { id: 'hero', label: 'Section Hero', description: 'Titre et présentation principale' },
    { id: 'about', label: 'À propos', description: 'Biographie professionnelle' },
    { id: 'publications', label: 'Publications', description: 'Résumés de publications' },
    { id: 'courses', label: 'Cours', description: 'Descriptions de cours' },
    { id: 'research', label: 'Recherche', description: 'Intérêts de recherche' },
    { id: 'contact', label: 'Contact', description: 'Informations de contact' }
  ];

  return (
    <div className="p-4">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">🤖 Assistant IA</h3>
        <p className="text-sm text-gray-600">
          Régénérez individuellement chaque section avec l'intelligence artificielle.
        </p>
      </div>

      <div className="space-y-3">
        {sections.map(section => (
          <div key={section.id} className="p-4 bg-gray-50 rounded-lg border">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-900">{section.label}</h4>
              <button
                onClick={() => onRegenerateSection(section.id)}
                disabled={aiGenerating}
                className="px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded-md hover:bg-purple-200 disabled:opacity-50 transition-colors"
              >
                <HiOutlineRefresh className="w-4 h-4 inline mr-1" />
                Régénérer
              </button>
            </div>
            <p className="text-xs text-gray-500">{section.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// ========================================
// COMPOSANTS UTILITAIRES (inchangés)
// ========================================

const ActionButton = ({ 
  icon, 
  label, 
  variant = 'secondary', 
  loading = false, 
  disabled = false, 
  onClick, 
  tooltip 
}) => {
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl',
    secondary: 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200',
    ai: 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      title={tooltip}
      className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]}`}
    >
      {loading ? (
        <div className="w-5 h-5 mr-2 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        <span className="mr-2">{icon}</span>
      )}
      {label}
    </button>
  );
};

const LoadingScreen = () => (
  <div className="h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-pulse">
        <HiOutlineSparkles className="w-8 h-8 text-white" />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Chargement du Site Builder</h2>
      <p className="text-gray-600 mb-6">Préparation de votre environnement de création...</p>
      <div className="w-64 mx-auto bg-gray-200 rounded-full h-2 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-full w-3/4 animate-pulse"></div>
      </div>
    </div>
  </div>
);

const NotificationBanner = ({ error, success }) => {
  if (!error && !success) return null;

  return (
    <div className={`px-6 py-3 ${error ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'} border-b`}>
      <div className="flex items-center">
        {error ? (
          <HiOutlineExclamation className="w-5 h-5 text-red-500 mr-3" />
        ) : (
          <HiOutlineCheckCircle className="w-5 h-5 text-green-500 mr-3" />
        )}
        <span className={`text-sm font-medium ${error ? 'text-red-800' : 'text-green-800'}`}>
          {error || success}
        </span>
      </div>
    </div>
  );
};

const Footer = ({ formattedSiteData }) => (
  <footer className="bg-white border-t px-6 py-3">
    <div className="flex justify-between items-center text-sm text-gray-500">
      <div className="flex items-center space-x-4">
        <span>Dernière modification: {formattedSiteData?.lastUpdated || 'Jamais'}</span>
        <span>•</span>
        <span>{formattedSiteData?.sectionCount || 0} sections</span>
      </div>
      <div className="flex items-center space-x-2">
        <span>Powered by</span>
        <HiOutlineSparkles className="w-4 h-4 text-purple-500" />
        <span className="font-medium">IA</span>
      </div>
    </div>
  </footer>
);

// ========================================
// ⚠️ COMPOSANTS TEMPORAIRES (ÉTAPES 3-4)
// ========================================

const AIWorkspace = () => (
  <div className="flex-1 flex items-center justify-center text-gray-500">
    <div className="text-center">
      <HiOutlineSparkles className="w-16 h-16 mx-auto mb-4 text-gray-300" />
      <h3 className="text-lg font-medium mb-2">Espace de travail IA</h3>
      <p>Fonctionnalités IA avancées - Étape 3</p>
    </div>
  </div>
);

const PreviewArea = () => (
  <div className="flex-1 flex items-center justify-center text-gray-500">
    <div className="text-center">
      <HiOutlineEye className="w-16 h-16 mx-auto mb-4 text-gray-300" />
      <h3 className="text-lg font-medium mb-2">Zone de prévisualisation</h3>
      <p>Aperçu temps réel - Étape 4</p>
    </div>
  </div>
);

const PreviewSidebar = () => (
  <div className="p-4 text-center text-gray-500">
    <HiOutlineEye className="w-12 h-12 mx-auto mb-3 text-gray-300" />
    <p>Sidebar aperçu - Étape 4</p>
  </div>
);

const ErrorScreen = ({ message }) => (
  <div className="h-screen flex items-center justify-center text-red-600">
    <div className="text-center">
      <HiOutlineExclamation
       className="w-16 h-16 mx-auto mb-4" />
      <h2 className="text-xl font-semibold mb-2">Erreur</h2>
      <p>{message}</p>
    </div>
  </div>
);

export default SiteBuilderApp;
// src/pages/SiteBuilder.jsx - Page principale du constructeur de site
import React, { useState } from 'react';
import useSiteSettings from '../../hooks/useSiteSettings';
import Preview from '../../components/website-builder/Preview';
import ThemeSelector from '../../components/website-builder/ThemeSelector';
import ColorPicker from '../../components/website-builder/ColorPicker';
import FontSelector from '../../components/website-builder/FontSelector';
import LayoutEditor from '../../components/website-builder/LayoutEditor';
import SectionManager from '../../components/website-builder/SectionManager';
import ResponsiveTester from '../../components/website-builder/ResponsiveTester';
import SiteInfo from '../../components/website-builder/SiteInfo';
import { 
  HiOutlineSave, 
  HiOutlineGlobe, 
  HiOutlineColorSwatch, 
  HiOutlineTemplate,
  HiOutlineViewBoards,
  HiOutlineDocumentText,
  HiOutlineExclamation,
  HiOutlineCheckCircle,
  HiArrowLeft
} from 'react-icons/hi';
import { Link } from 'react-router-dom';
import siteService from '../../services/api/site.service';

export default function SiteBuilder() {
  // Récupérer les données et fonctions du hook
  const { 
    settings, 
    loading, 
    error, 
    updateSettings, 
    saveSettings, 
    isSaving, 
    saveSuccess 
  } = useSiteSettings();
  
  // État pour gérer l'onglet actif et l'appareil de prévisualisation
  const [activeTab, setActiveTab] = useState('theme');
  const [previewDevice, setPreviewDevice] = useState('desktop');
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState('');
  const [publishError, setPublishError] = useState('');
  
  // Gérer la publication du site
  const handlePublish = async () => {
    const userId = JSON.parse(localStorage.getItem('user') || '{}').id;
    if (!userId) {
      setPublishError('Utilisateur non identifié');
      return;
    }
    
    try {
      setIsPublishing(true);
      await siteService.publishWebsite(userId);
      setPublishSuccess('Votre site a été publié avec succès!');
      
      // Effacer le message de succès après 5 secondes
      setTimeout(() => setPublishSuccess(''), 5000);
    } catch (err) {
      console.error('Erreur lors de la publication:', err);
      setPublishError('Erreur lors de la publication du site.');
    } finally {
      setIsPublishing(false);
    }
  };
  
  // Affichage pendant le chargement
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        <span className="ml-3 text-lg text-gray-700">Chargement de vos paramètres...</span>
      </div>
    );
  }

  // Configuration des onglets
  const tabs = [
    { id: 'info', label: 'Informations', icon: <HiOutlineDocumentText className="w-5 h-5" /> },
    { id: 'theme', label: 'Thème', icon: <HiOutlineColorSwatch className="w-5 h-5" /> },
    { id: 'layout', label: 'Structure', icon: <HiOutlineTemplate className="w-5 h-5" /> },
    { id: 'sections', label: 'Sections', icon: <HiOutlineViewBoards className="w-5 h-5" /> },
  ];

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b px-6 py-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/dashboard" className="text-gray-600 hover:text-gray-800 flex items-center mr-4">
              <HiArrowLeft className="w-5 h-5 mr-1" />
              <span>Retour</span>
            </Link>
            <h1 className="text-xl font-semibold text-gray-800">Éditeur de Site Web</h1>
          </div>
          
          <div className="flex space-x-3">
            <button
              onClick={saveSettings}
              disabled={isSaving}
              className="py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow-sm flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <HiOutlineSave className="mr-2 w-5 h-5" />
              {isSaving ? 'Enregistrement...' : 'Enregistrer'}
            </button>
            
            <button
              onClick={handlePublish}
              disabled={isPublishing}
              className="py-2 px-4 bg-green-600 hover:bg-green-700 text-white rounded-md shadow-sm flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <HiOutlineGlobe className="mr-2 w-5 h-5" />
              {isPublishing ? 'Publication...' : 'Publier le site'}
            </button>
          </div>
        </div>
        
        {/* Messages d'état */}
        <div className="mt-2 flex flex-wrap gap-2">
          {error && (
            <div className="p-2 bg-red-50 text-red-600 rounded text-sm flex items-center">
              <HiOutlineExclamation className="w-4 h-4 mr-1" />
              {error}
            </div>
          )}
          
          {saveSuccess && (
            <div className="p-2 bg-green-50 text-green-600 rounded text-sm flex items-center">
              <HiOutlineCheckCircle className="w-4 h-4 mr-1" />
              {saveSuccess}
            </div>
          )}
          
          {publishError && (
            <div className="p-2 bg-red-50 text-red-600 rounded text-sm flex items-center">
              <HiOutlineExclamation className="w-4 h-4 mr-1" />
              {publishError}
            </div>
          )}
          
          {publishSuccess && (
            <div className="p-2 bg-green-50 text-green-600 rounded text-sm flex items-center">
              <HiOutlineCheckCircle className="w-4 h-4 mr-1" />
              {publishSuccess}
            </div>
          )}
        </div>
      </header>
      
      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-80 bg-white shadow-lg overflow-y-auto border-r">
          {/* Tabs */}
          <div className="flex border-b">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center p-3 flex-1 justify-center ${
                  activeTab === tab.id 
                    ? 'border-b-2 border-blue-500 text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.icon}
                <span className="ml-2 text-sm">{tab.label}</span>
              </button>
            ))}
          </div>
          
          {/* Tab Content */}
          <div className="p-4">
            {activeTab === 'info' && (
              <SiteInfo
                siteInfo={{
                  title: settings.siteTitle,
                  description: settings.siteDescription
                }}
                onChange={(info) => updateSettings(info)}
              />
            )}
            
            {activeTab === 'theme' && (
              <div className="space-y-6">
                <ThemeSelector
                  selectedTheme={settings.theme}
                  onChange={(theme) => updateSettings({ theme })}
                />
                
                <div className="space-y-4">
                  <h3 className="font-medium text-gray-800">Couleurs</h3>
                  <ColorPicker
                    colors={settings.colors}
                    onChange={(colors) => updateSettings({ colors })}
                  />
                </div>
                
                <div className="space-y-4">
                  <h3 className="font-medium text-gray-800">Typographie</h3>
                  <FontSelector
                    typography={settings.typography}
                    onChange={(typography) => updateSettings({ typography })}
                  />
                </div>
              </div>
            )}
            
            {activeTab === 'layout' && (
              <LayoutEditor
                layout={settings.layout}
                onChange={(layout) => updateSettings({ layout })}
              />
            )}
            
            {activeTab === 'sections' && (
              <SectionManager
                sections={settings.sections}
                onChange={(sections) => updateSettings({ sections })}
              />
            )}
          </div>
        </div>
        
        {/* Preview Area */}
        <div className="flex-1 overflow-hidden flex flex-col">
          <div className="p-3 flex border-b bg-white shadow-sm justify-between items-center">
            <div className="text-sm text-gray-500">
              <span className="font-semibold">URL:</span> {window.location.origin}/{settings.siteTitle?.toLowerCase().replace(/\s+/g, '-') || 'site-academique'}
            </div>
            <ResponsiveTester
              device={previewDevice}
              onChange={setPreviewDevice}
            />
          </div>
          
          <div className="flex-1 overflow-auto bg-gray-100 p-6">
            <div className={`
              mx-auto transition-all duration-300 bg-white shadow-lg rounded-lg overflow-hidden
              ${previewDevice === 'mobile' ? 'max-w-sm' : ''}
              ${previewDevice === 'tablet' ? 'max-w-md' : ''}
              ${previewDevice === 'desktop' ? 'max-w-4xl' : ''}
            `}>
              <Preview settings={settings} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
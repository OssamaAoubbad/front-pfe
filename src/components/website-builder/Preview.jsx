// src/components/website-builder/Preview.jsx (suite)
import React, { useEffect, useState } from 'react';
import { 
  HiOutlineAcademicCap,
  HiOutlineMail,
  HiOutlineOfficeBuilding,
  HiOutlinePhone
} from 'react-icons/hi';

// Import des composants de section dynamiques
import PublicationsSection from './PublicationSection';
import CoursesSection from './CoursesSection';
// Styles CSS pour le prévisualisateur avec valeurs par défaut pour éviter les erreurs
const getGlobalStyles = (colors = {}, typography = {}, layout = {}) => {
  // Utilisation des valeurs par défaut si les propriétés sont undefined
  return `
    :root {
      --primary-color: ${colors?.primary || '#3B82F6'};
      --secondary-color: ${colors?.secondary || '#10B981'};
      --background-color: ${colors?.background || '#F9FAFB'};
      --text-color: ${colors?.text || '#1F2937'};
      --accent-color: ${colors?.accent || '#8B5CF6'};
      --heading-font: ${typography?.headingFont || 'font-serif'};
      --body-font: ${typography?.bodyFont || 'font-sans'};
      --heading-weight: ${typography?.headingWeight || 'font-bold'};
    }
    
    body {
      font-family: var(--body-font);
      background-color: var(--background-color);
      color: var(--text-color);
    }
    
    h1, h2, h3, h4, h5, h6 {
      font-family: var(--heading-font);
      font-weight: var(--heading-weight);
      color: var(--primary-color);
    }
    
    a {
      color: var(--primary-color);
      text-decoration: none;
    }
    
    a:hover {
      text-decoration: underline;
    }
    
    .btn-primary {
      background-color: var(--primary-color);
      color: white;
    }
    
    .btn-secondary {
      background-color: var(--secondary-color);
      color: white;
    }
    
    .accent-text {
      color: var(--accent-color);
    }
  `;
};

export default function Preview({ settings = {} }) {
  const [loading, setLoading] = useState(true);
  
  // Vérification de l'existence des propriétés nécessaires et création de valeurs par défaut
  const safeSettings = {
    colors: settings?.colors || {
      primary: '#3B82F6',
      secondary: '#10B981',
      background: '#F9FAFB',
      text: '#1F2937',
      accent: '#8B5CF6'
    },
    typography: settings?.typography || {
      headingFont: 'font-serif',
      bodyFont: 'font-sans',
      headingWeight: 'font-bold',
      fontSizes: {
        headingSize: '28',
        bodySize: '16'
      }
    },
    layout: settings?.layout || {
      containerWidth: 'max-w-6xl',
      headerStyle: 'standard',
      footerStyle: 'simple',
      navigationPosition: 'top'
    },
    sections: settings?.sections || [],
    siteTitle: settings?.siteTitle || 'Site Académique',
    siteDescription: settings?.siteDescription || 'Description du site'
  };
  
  // Simuler un temps de chargement pour la prévisualisation
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Rendre la prévisualisation en fonction du type de section
  const renderSection = (section) => {
    if (!section?.visible) return null;
    
    switch (section.type) {
      case 'hero':
        return renderHeroSection(section);
      case 'about':
        return renderAboutSection(section);
      case 'publications':
        // Utiliser le composant dynamique pour les publications
        return <PublicationsSection 
                 key={section.id} 
                 section={section} 
                 colors={safeSettings.colors} 
                 typography={safeSettings.typography} 
               />;
      case 'courses':
        // Utiliser le composant dynamique pour les cours
        return <CoursesSection 
                 key={section.id} 
                 section={section} 
                 colors={safeSettings.colors} 
                 typography={safeSettings.typography} 
               />;
      case 'research':
        return renderResearchSection(section);
      case 'custom':
        return renderCustomSection(section);
      default:
        return (
          <div key={section.id} className="py-8 text-center text-gray-500">
            <p>Section de type "{section.type}" non disponible en prévisualisation.</p>
          </div>
        );
    }
  };
  
  // Rendu de la section Hero
  const renderHeroSection = (section) => {
    const { content = {} } = section;
    const { typography, colors } = safeSettings;
    
    return (
      <div className="py-12 md:py-16 px-6 text-center">
        <h1 className={`text-4xl ${typography.headingWeight} mb-4`} style={{ color: colors.primary }}>
          {content.title || 'Votre Nom'}
        </h1>
        <p className="text-xl mb-6" style={{ color: colors.secondary }}>
          {content.subtitle || 'Titre Professionnel'}
        </p>
        <p className="max-w-2xl mx-auto mb-8 text-base">
          {content.description || 'Courte description de votre profil académique'}
        </p>
        <button 
          className="px-6 py-2 rounded-md transition-colors"
          style={{ backgroundColor: colors.primary, color: 'white' }}
        >
          {content.buttonText || 'Voir mes publications'}
        </button>
      </div>
    );
  };
  
  // Rendu de la section À propos
  const renderAboutSection = (section) => {
    const { content = {} } = section;
    const { typography, colors } = safeSettings;
    
    return (
      <div className="py-10 px-6">
        <h2 className={`text-2xl ${typography.headingWeight} mb-6 text-center`} style={{ color: colors.primary }}>
          {section.title || 'À propos'}
        </h2>
        
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {content.image && (
            <div className="md:w-1/3">
              <div className="aspect-w-4 aspect-h-5 bg-gray-200 rounded-lg overflow-hidden">
                <div className="flex items-center justify-center">
                  <span className="text-gray-400">Photo de profil</span>
                </div>
              </div>
            </div>
          )}
          
          <div className={content.image ? 'md:w-2/3' : 'w-full'}>
            <div className="prose max-w-none">
              <p>{content.bio || 'Votre biographie professionnelle...'}</p>
            </div>
            
            <div className="mt-6 space-y-3">
              <h3 className="text-lg font-medium" style={{ color: colors.secondary }}>Contact</h3>
              
              <div className="flex items-center">
                <HiOutlineMail className="w-5 h-5 mr-2" style={{ color: colors.primary }} />
                <span>{content.contactInfo?.email || 'email@exemple.com'}</span>
              </div>
              
              <div className="flex items-center">
                <HiOutlineOfficeBuilding className="w-5 h-5 mr-2" style={{ color: colors.primary }} />
                <span>{content.contactInfo?.office || 'Bureau'}</span>
              </div>
              
              <div className="flex items-center">
                <HiOutlinePhone className="w-5 h-5 mr-2" style={{ color: colors.primary }} />
                <span>{content.contactInfo?.phone || 'Téléphone'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  // Rendu de la section Recherche
  const renderResearchSection = (section) => {
    const { content = {} } = section;
    const { typography, colors } = safeSettings;
    
    // Projets de recherche fictifs pour la prévisualisation
    const dummyProjects = [
      {
        id: 1,
        title: "Intelligence Artificielle dans l'Éducation",
        status: "En cours",
        description: "Exploration des applications de l'IA pour améliorer l'expérience d'apprentissage."
      },
      {
        id: 2,
        title: "Systèmes de Recommandation pour les Plateformes Académiques",
        status: "Terminé",
        description: "Développement d'algorithmes de recommandation pour les ressources académiques."
      }
    ];
    
    return (
      <div className="py-10 px-6">
        <h2 className={`text-2xl ${typography.headingWeight} mb-6 text-center`} style={{ color: colors.primary }}>
          {section.title || 'Projets de Recherche'}
        </h2>
        
        <div className="space-y-8">
          {dummyProjects.map((project) => (
            <div key={project.id} className="border-l-4 pl-4 py-2" style={{ borderColor: colors.accent }}>
              <h3 className="text-lg font-medium mb-1" style={{ color: colors.primary }}>
                {project.title}
              </h3>
              <p className="text-sm mb-2">
                <span 
                  className="inline-block px-2 py-1 rounded-full text-xs"
                  style={{ 
                    backgroundColor: project.status === "En cours" ? colors.secondary : colors.primary,
                    color: 'white'
                  }}
                >
                  {project.status}
                </span>
              </p>
              <p className="text-sm text-gray-700">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  // Rendu d'une section personnalisée
  const renderCustomSection = (section) => {
    const { content = {} } = section;
    const { typography, colors } = safeSettings;
    
    return (
      <div className="py-10 px-6">
        <h2 className={`text-2xl ${typography.headingWeight} mb-6 text-center`} style={{ color: colors.primary }}>
          {content.title || section.title || 'Section Personnalisée'}
        </h2>
        
        <div className="prose max-w-none mx-auto">
          <p className="text-center">{content.content || 'Contenu personnalisé...'}</p>
        </div>
      </div>
    );
  };
  
  // Rendu de l'en-tête
  const renderHeader = () => {
    const { layout, typography, colors } = safeSettings;
    
    return (
      <header 
        className={`px-6 py-4 ${layout.headerStyle === 'sticky' ? 'sticky top-0 z-10' : ''}`}
        style={{ backgroundColor: colors.background, borderBottom: `1px solid ${colors.secondary}25` }}
      >
        <div className={`flex justify-between items-center ${layout.containerWidth} mx-auto`}>
          <div className="flex items-center">
            <HiOutlineAcademicCap className="w-6 h-6 mr-2" style={{ color: colors.primary }} />
            <span className={`text-lg ${typography.headingWeight}`} style={{ color: colors.primary }}>
              {safeSettings.siteTitle || 'Site Académique'}
            </span>
          </div>
          
          <nav>
            <ul className="flex space-x-6">
              {safeSettings.sections
                .filter(s => s?.visible)
                .map(section => (
                  <li key={section.id}>
                    <a 
                      href={`#${section.id}`}
                      className="text-sm hover:underline"
                      style={{ color: colors.text }}
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
            </ul>
          </nav>
        </div>
      </header>
    );
  };
  
  // Rendu du pied de page
  const renderFooter = () => {
    const { layout, colors } = safeSettings;
    
    return (
      <footer 
        className="px-6 py-8 text-center"
        style={{ backgroundColor: colors.primary, color: 'white' }}
      >
        <div className={`${layout.containerWidth} mx-auto`}>
          <p className="text-sm opacity-90">
            &copy; {new Date().getFullYear()} {safeSettings.siteTitle || 'Site Académique'}
          </p>
          <p className="text-xs mt-1 opacity-70">
            Développé avec la Plateforme Web Intelligente pour les Enseignants-Chercheurs.
          </p>
        </div>
      </footer>
    );
  };

  // Chargement
  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2" style={{ borderColor: safeSettings.colors.primary }}></div>
        <span className="ml-3 text-sm" style={{ color: safeSettings.colors.text }}>Génération de l'aperçu...</span>
      </div>
    );
  }

  // Prévisualisation complète
  return (
    <div className="preview-container">
      {/* Styles globaux */}
      <style dangerouslySetInnerHTML={{ __html: getGlobalStyles(safeSettings.colors, safeSettings.typography, safeSettings.layout) }} />
      
      {/* Structure du site */}
      <div style={{ backgroundColor: safeSettings.colors.background, color: safeSettings.colors.text }}>
        {renderHeader()}
        
        <main className={`${safeSettings.layout.containerWidth} mx-auto`}>
          {safeSettings.sections
            .sort((a, b) => (a?.order || 0) - (b?.order || 0))
            .map(section => (
              <div key={section.id} id={section.id}>
                {renderSection(section)}
              </div>
            ))}
        </main>
        
        {renderFooter()}
      </div>
    </div>
  );
}
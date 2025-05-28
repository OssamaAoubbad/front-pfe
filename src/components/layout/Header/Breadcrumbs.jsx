import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Breadcrumbs = () => {
  const location = useLocation();
  const { t } = useTranslation();

  // Si on est sur /dashboard, pas besoin de breadcrumbs
  if (location.pathname === '/dashboard') return null;

  // Découper le chemin en segments
  const segments = location.pathname.split('/').filter(Boolean);

  // Mapping des chemins vers les traductions
  const translations = {
    dashboard: t('navigation.dashboard'),
    course: t('navigation.courses'),
    new: t('navigation.newCourse'),
    publications: t('navigation.publications'),
    cv: t('navigation.cv'),
    website: t('navigation.website'),
    // Ajoute ici tes autres clés
  };

  return (
    <div className="hidden lg:flex items-center ml-6">
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center space-x-4">
          {/* Lien Home */}
          <li>
            <Link to="/dashboard" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
              <span className="sr-only">Home</span>
            </Link>
          </li>
          
          {/* Chemin dynamique avec liens cliquables */}
          {segments.map((segment, index) => {
            const pathToHere = '/' + segments.slice(0, index + 1).join('/');
            const label = translations[segment] || segment;
            const isLastSegment = index === segments.length - 1;
            
            return (
              <li key={pathToHere} className="flex items-center">
                <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
                
                {isLastSegment ? (
                  <span className="ml-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                    {label}
                  </span>
                ) : (
                  <Link 
                    to={pathToHere} 
                    className="ml-4 text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    {label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
};

export default Breadcrumbs;
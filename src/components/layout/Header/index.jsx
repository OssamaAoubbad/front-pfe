import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { Sun, Moon, HelpCircle } from 'lucide-react';
import { useDarkMode } from '../../../hooks/useDarkMode'; 

import SearchBox from './SearchBox';
import LanguageSelector from './LanguageSelector';
import NotificationsMenu from './NotificationMenu';
import UserMenu from './UserMenu';
import Breadcrumbs from './Breadcrumbs';

const Header = ({ onOpenSidebar }) => {
  const [pageTitle, setPageTitle] = useState('');
  const { darkMode, toggleDarkMode } = useDarkMode();
  const { t } = useTranslation();
  const location = useLocation();
  
  useEffect(() => {
  switch (location.pathname) {
    case '/dashboard':
      setPageTitle(t('navigation.dashboard'));
      break;
    case '/publications':
      setPageTitle(t('navigation.publications'));
      break;
    case '/course':
      setPageTitle(t('navigation.courses'));
      break;
    case '/cv':
      setPageTitle(t('navigation.cv'));
      break;
    case '/website':
      setPageTitle(t('navigation.website'));
      break;
    default:
      if (location.pathname.startsWith('/courses/new')) {
        setPageTitle(t('navigation.newCourse'));
      } else if (location.pathname.startsWith('/courses/')) {
        setPageTitle(t('navigation.courseDetails'));
      } else if (location.pathname.startsWith('/publications/new')) {
        setPageTitle(t('navigation.newPublication'));
      } else if (location.pathname.startsWith('/publications/')) {
        setPageTitle(t('navigation.publicationDetails'));
      } else {
        setPageTitle(t('header.title'));
      }
  }
}, [location, t]);

  
  return (
    <header className="bg-white shadow-sm dark:bg-zinc-800 dark:border-b dark:border-zinc-700 transition-colors duration-200 relative z-50">
      <div className="flex justify-between items-center py-3 px-4 sm:px-6 lg:px-8">
        {/* Left side: Menu button & Page title */}
        <div className="flex items-center">
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 dark:hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onClick={onOpenSidebar}
          >
            <span className="sr-only">{t('open')}</span>
            <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white ml-2 md:ml-0">{pageTitle}</h1>
          
          <Breadcrumbs pageTitle={pageTitle} />
        </div>
        
        {/* Right side: Actions */}
        <div className="flex items-center space-x-4">
          <SearchBox />
          <LanguageSelector />
          
          {/* Dark mode toggle */}
          <button
            type="button"
            onClick={toggleDarkMode}
            className="rounded-lg bg-gray-100 dark:bg-zinc-700 p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-transform duration-200 transform hover:scale-105"
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>
          
          {/* Help button */}
          <button
            type="button"
            className="hidden sm:block rounded-lg bg-gray-100 dark:bg-zinc-700 p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-transform duration-200 transform hover:scale-105"
            aria-label="Help"
          >
            <HelpCircle className="h-5 w-5" />
          </button>
          
          <NotificationsMenu />
          <UserMenu />
        </div>
      </div>
    </header>
  );
};

export default Header;
import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown } from 'lucide-react';

const LanguageSelector = () => {
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const languageRef = useRef(null);
  const { t, i18n } = useTranslation();

  const languages = [
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'ar', name: 'العربية', flag: '🇲🇦' }
  ];

  // Gestionnaire de clics à l'extérieur pour fermer le menu
  useEffect(() => {
    function handleClickOutside(event) {
      if (languageRef.current && !languageRef.current.contains(event.target)) {
        setLanguageMenuOpen(false);
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Fonction pour changer la langue
  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    setLanguageMenuOpen(false);
  };

  return (
    <div className="relative" ref={languageRef}>
      <button
        onClick={() => setLanguageMenuOpen(!languageMenuOpen)}
        className="flex items-center rounded-md text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 bg-gray-100 dark:bg-zinc-700 py-1.5 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <span>{languages.find(lang => lang.code === i18n.language)?.flag || '🌐'}</span>
        <span className="ml-1.5 hidden md:inline">{i18n.language.toUpperCase()}</span>
        <ChevronDown className="ml-1 h-4 w-4" />
      </button>
      
      {languageMenuOpen && (
        <div className="absolute right-0 mt-2 w-40 origin-top-right rounded-md bg-white dark:bg-zinc-800 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none divide-y divide-gray-100 dark:divide-zinc-700 z-50">
          <div className="py-1">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                className={`
                  ${i18n.language === lang.code ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-zinc-700'}
                  flex w-full items-center px-4 py-2 text-sm
                `}
              >
                <span className="mr-2">{lang.flag}</span>
                <span>{lang.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;
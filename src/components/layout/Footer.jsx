import React from 'react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  
  return (
    <footer className="mt-auto bg-white dark:bg-zinc-800 border-t border-gray-200 dark:border-zinc-700 py-4 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()} AcademicProfile. Université Cadi Ayyad
          </p>
        </div>
        <div className="flex items-center space-x-6">
          <a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300">
            {t('footer.help')}
          </a>
          <a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300">
            {t('footer.privacy')}
          </a>
          <a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300">
            {t('footer.terms')}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
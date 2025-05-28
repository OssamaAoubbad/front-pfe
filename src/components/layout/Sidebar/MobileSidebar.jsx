
import React from 'react';
import { useTranslation } from 'react-i18next';
import AcademicSidebar from './index';

const MobileSidebar = ({ isOpen, onClose, user }) => {
  const { t } = useTranslation();
  
  return (
    <div 
      className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ease-in-out ${
        isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div 
        className="fixed inset-0 bg-gray-600 bg-opacity-75 transition-opacity"
        onClick={onClose}
      ></div>
      <div 
        className={`relative flex w-full max-w-xs flex-1 flex-col bg-white dark:bg-zinc-900 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="absolute top-0 right-0 -mr-12 pt-2">
          <button
            className="ml-1 flex h-10 w-10 items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            onClick={onClose}
          >
            <span className="sr-only">{t('close')}</span>
            <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <AcademicSidebar user={user} />
      </div>
    </div>
  );
};

export default MobileSidebar;
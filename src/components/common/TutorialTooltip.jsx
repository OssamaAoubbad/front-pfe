import React from 'react';
import { useTranslation } from 'react-i18next';

const TutorialTooltip = ({ onDismiss, onStartTour }) => {
  const { t } = useTranslation();

  return (
    <div className="fixed left-1/2 transform -translate-x-1/2 bottom-6 z-30">
      <div className="bg-blue-600 text-white rounded-lg shadow-lg p-4 max-w-md">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium">{t('tutorial.welcome')}</h3>
            <div className="mt-1 text-sm">
              <p>{t('tutorial.startMessage')}</p>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <button
                type="button"
                className="text-xs text-white underline"
                onClick={onDismiss}
              >
                {t('tutorial.skip')}
              </button>
              <button
                type="button"
                className="inline-flex items-center rounded-md bg-blue-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                onClick={onStartTour}
              >
                {t('tutorial.startTour')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorialTooltip;
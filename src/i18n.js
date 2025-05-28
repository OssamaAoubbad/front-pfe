// src/i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locales/en/translation.json';
import fr from './locales/fr/translation.json';
import ar from './locales/ar/translation.json';

i18n
  // Détection de la langue du navigateur (optionnel)
  .use(LanguageDetector)
  // Passer l'instance i18n à react-i18next
  .use(initReactI18next)
  // Initialiser i18next
  .init({
    resources: {
      en: { translation: en },
      fr: { translation: fr },
      ar: { translation: ar },
    },
    lng: localStorage.getItem('language') || 'fr', // Langue par défaut
    fallbackLng: 'en', // Langue de secours
    interpolation: {
      escapeValue: false, // Pas besoin d'échapper les valeurs en React
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    }
  });

// Fonction pour changer la direction du document selon la langue
export const changeDocumentDirection = (language) => {
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('rtl-layout', language === 'ar');
};

// Appliquer la direction initiale
changeDocumentDirection(i18n.language);

// Écouter les changements de langue
i18n.on('languageChanged', (lng) => {
  changeDocumentDirection(lng);
  localStorage.setItem('language', lng);
});

export default i18n;
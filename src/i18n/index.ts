import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import ho from './ho.json';
import gondi from './gondi.json';

i18n.use(initReactI18next).init({
  compatibilityJSON: 'v4',
  resources: { 
    en: { translation: en }, 
    ho: { translation: ho }, 
    gondi: { translation: gondi } 
  },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
});

export default i18n;

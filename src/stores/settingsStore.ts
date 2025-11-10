import { create } from 'zustand';
import { asyncStorage } from '../lib/storage';

interface SettingsState {
  language: string;
  voiceSpeed: number;
  highContrast: boolean;
  initialized: boolean;
  setLanguage: (lang: string) => void;
  setVoiceSpeed: (speed: number) => void;
  toggleHighContrast: () => void;
  clearCache: () => void;
  initialize: () => void;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  language: 'en',
  voiceSpeed: 1.0,
  highContrast: false,
  initialized: false,
  
  initialize: async () => {
    if (get().initialized) return;
    try {
      const language = await asyncStorage.getString('language') || 'en';
      const voiceSpeed = await asyncStorage.getNumber('voiceSpeed') || 1.0;
      const highContrast = await asyncStorage.getBoolean('highContrast') || false;
      set({ language, voiceSpeed, highContrast, initialized: true });
    } catch (error) {
      console.warn('Error loading settings:', error);
      set({ initialized: true });
    }
  },
  
  setLanguage: async (lang) => {
    set({ language: lang });
    try {
      await asyncStorage.set('language', lang);
    } catch (error) {
      console.warn('Error saving language:', error);
    }
  },
  
  setVoiceSpeed: async (speed) => {
    set({ voiceSpeed: speed });
    try {
      await asyncStorage.set('voiceSpeed', speed);
    } catch (error) {
      console.warn('Error saving voice speed:', error);
    }
  },
  
  toggleHighContrast: async () => {
    const newValue = !get().highContrast;
    set({ highContrast: newValue });
    try {
      await asyncStorage.set('highContrast', newValue);
    } catch (error) {
      console.warn('Error saving high contrast:', error);
    }
  },
  
  clearCache: async () => {
    try {
      await asyncStorage.clearAll();
      set({ language: 'en', voiceSpeed: 1.0, highContrast: false });
    } catch (error) {
      console.warn('Error clearing cache:', error);
    }
  }
}));

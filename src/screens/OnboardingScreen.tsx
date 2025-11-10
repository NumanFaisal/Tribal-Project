import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useI18n } from '../hooks/useI18n';
import { useSettingsStore } from '../stores/settingsStore';

interface Props {
  onComplete: () => void;
}

export default function OnboardingScreen({ onComplete }: Props) {
  const { t, setLang, languages } = useI18n();
  const [selectedLang, setSelectedLang] = useState('en');
  const setLanguage = useSettingsStore(state => state.setLanguage);

  const handleContinue = () => {
    setLang(selectedLang);
    setLanguage(selectedLang);
    onComplete();
  };

  const languageNames: Record<string, string> = {
    en: 'English',
    ho: 'Ho (ᱦᱳ)',
    gondi: 'Gondi (गोंडी)'
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{t('onboarding.welcome')}</Text>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('onboarding.select_language')}</Text>
        {languages.map((lang) => (
          <TouchableOpacity
            key={lang}
            style={[styles.langButton, selectedLang === lang && styles.langButtonActive]}
            onPress={() => setSelectedLang(lang)}
          >
            <Text style={[styles.langText, selectedLang === lang && styles.langTextActive]}>
              {languageNames[lang]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerTitle}>{t('onboarding.disclaimer_title')}</Text>
        <Text style={styles.disclaimerText}>{t('onboarding.disclaimer_text')}</Text>
      </View>

      <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
        <Text style={styles.continueText}>{t('onboarding.continue')}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 30,
    color: '#2c3e50'
  },
  section: {
    marginVertical: 20
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#34495e'
  },
  langButton: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ddd',
    marginBottom: 10
  },
  langButtonActive: {
    borderColor: '#3498db',
    backgroundColor: '#ebf5fb'
  },
  langText: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center'
  },
  langTextActive: {
    color: '#3498db',
    fontWeight: '600'
  },
  disclaimer: {
    backgroundColor: '#fff3cd',
    padding: 16,
    borderRadius: 8,
    marginVertical: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#ffc107'
  },
  disclaimerTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#856404'
  },
  disclaimerText: {
    fontSize: 14,
    color: '#856404',
    lineHeight: 20
  },
  continueButton: {
    backgroundColor: '#3498db',
    padding: 18,
    borderRadius: 8,
    marginTop: 20
  },
  continueText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center'
  }
});

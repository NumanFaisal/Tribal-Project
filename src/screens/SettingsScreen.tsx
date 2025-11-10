import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { useI18n } from '../hooks/useI18n';
import { useSettingsStore } from '../stores/settingsStore';
import { colors, spacing, borderRadius, typography } from '../theme/colors';
import Card from '../components/Card';

export default function SettingsScreen() {
  const { t, setLang, lang } = useI18n();
  const { highContrast, toggleHighContrast, clearCache, initialize, initialized } = useSettingsStore();

  useEffect(() => {
    if (!initialized) {
      initialize();
    }
  }, [initialized, initialize]);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'ho', name: 'Ho (ᱦᱳ)' },
    { code: 'gondi', name: 'Gondi (गोंडी)' }
  ];

  const handleLanguageChange = (languageCode: string) => {
    setLang(languageCode);
    // Also update settings store
    const { setLanguage } = useSettingsStore.getState();
    setLanguage(languageCode);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('settings.title')}</Text>
      </View>

      <Card style={styles.section}>
        <Text style={styles.sectionTitle}>{t('settings.language')}</Text>
        {languages.map((language) => (
          <TouchableOpacity
            key={language.code}
            style={[styles.option, lang === language.code && styles.optionActive]}
            onPress={() => handleLanguageChange(language.code)}
          >
            <Text style={[styles.optionText, lang === language.code && styles.optionTextActive]}>
              {language.name}
            </Text>
          </TouchableOpacity>
        ))}
      </Card>

      <Card style={styles.section}>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>{t('settings.high_contrast')}</Text>
          <Switch value={highContrast} onValueChange={toggleHighContrast} />
        </View>
      </Card>

      <Card style={styles.section}>
        <TouchableOpacity style={styles.clearButton} onPress={clearCache}>
          <Text style={styles.clearButtonText}>{t('settings.clear_cache')}</Text>
        </TouchableOpacity>
      </Card>

      <Card style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>{t('common.disclaimer')}</Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.lg,
    paddingTop: spacing.xl,
    backgroundColor: colors.primary,
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
  },
  title: {
    ...typography.h2,
    color: colors.white,
  },
  section: {
    margin: spacing.lg,
    marginTop: spacing.md,
  },
  sectionTitle: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.md,
    color: colors.textPrimary,
  },
  option: {
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
    backgroundColor: colors.surfaceVariant,
    borderWidth: 1,
    borderColor: colors.border,
  },
  optionActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  optionText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  optionTextActive: {
    color: colors.white,
    fontWeight: '600',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  switchLabel: {
    ...typography.body,
    color: colors.textPrimary,
  },
  clearButton: {
    backgroundColor: colors.error,
    padding: spacing.md,
    borderRadius: borderRadius.md,
  },
  clearButtonText: {
    ...typography.body,
    color: colors.white,
    fontWeight: '600',
    textAlign: 'center',
  },
  disclaimer: {
    margin: spacing.lg,
    marginTop: 0,
    backgroundColor: colors.warning + '20',
    borderColor: colors.warning,
    borderWidth: 1,
    borderLeftWidth: 4,
  },
  disclaimerText: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 18,
  },
});

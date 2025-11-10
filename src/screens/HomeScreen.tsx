import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useI18n } from '../hooks/useI18n';
import { NavigationProp } from '@react-navigation/native';
import { colors, spacing, borderRadius, typography } from '../theme/colors';
import Card from '../components/Card';

interface Props {
  navigation: NavigationProp<any>;
}

export default function HomeScreen({ navigation }: Props) {
  const { t } = useI18n();

  const quickActions = [
    { key: 'ai_chat', icon: '💬', screen: 'AIChat', color: colors.primary },
    { key: 'video', icon: '📹', screen: 'VideoCall', color: colors.accent },
    { key: 'triage', icon: '🏥', screen: 'Triage', color: colors.warning },
  ];

  const features = [
    { key: 'medicines', icon: '💊', screen: 'Medicines' },
    { key: 'records', icon: '📋', screen: 'HealthRecords' },
    { key: 'appointments', icon: '📅', screen: 'Appointments' },
    { key: 'emergency', icon: '🚨', screen: 'EmergencyContacts' },
    { key: 'reminders', icon: '⏰', screen: 'Reminders' },
    { key: 'guides', icon: '📚', screen: 'Guides' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.greeting}>{t('home.greeting')}</Text>
        <Text style={styles.title}>{t('app_name')}</Text>
      </View>

      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>{t('home.quick_actions')}</Text>
        <View style={styles.quickActionsGrid}>
          {quickActions.map((action) => (
            <TouchableOpacity
              key={action.key}
              style={[styles.quickActionCard, { borderLeftColor: action.color }]}
              onPress={() => navigation.navigate(action.screen)}
              activeOpacity={0.7}
            >
              <Text style={styles.quickActionIcon}>{action.icon}</Text>
              <Text style={styles.quickActionText}>{t(`home.${action.key}`)}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.features}>
        <Text style={styles.sectionTitle}>{t('home.features')}</Text>
        <View style={styles.featuresGrid}>
          {features.map((feature) => (
            <TouchableOpacity
              key={feature.key}
              style={styles.featureCard}
              onPress={() => navigation.navigate(feature.screen)}
              activeOpacity={0.7}
            >
              <Text style={styles.featureIcon}>{feature.icon}</Text>
              <Text style={styles.featureText}>{t(`home.${feature.key}`)}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity
        style={styles.settingsButton}
        onPress={() => navigation.navigate('Settings')}
        activeOpacity={0.7}
      >
        <Text style={styles.settingsIcon}>⚙️</Text>
        <Text style={styles.settingsText}>{t('home.settings')}</Text>
      </TouchableOpacity>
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
  greeting: {
    ...typography.bodySmall,
    color: colors.white,
    opacity: 0.9,
    marginBottom: spacing.xs,
  },
  title: {
    ...typography.h1,
    color: colors.white,
    fontSize: 28,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
    color: colors.textPrimary,
  },
  quickActions: {
    padding: spacing.lg,
  },
  quickActionsGrid: {
    gap: spacing.md,
  },
  quickActionCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 4,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  quickActionIcon: {
    fontSize: 32,
    marginRight: spacing.md,
  },
  quickActionText: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
    flex: 1,
  },
  features: {
    padding: spacing.lg,
    paddingTop: 0,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  featureCard: {
    width: '48%',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
    borderWidth: 1,
    borderColor: colors.border,
  },
  featureIcon: {
    fontSize: 36,
    marginBottom: spacing.sm,
  },
  featureText: {
    ...typography.bodySmall,
    textAlign: 'center',
    color: colors.textPrimary,
  },
  settingsButton: {
    margin: spacing.lg,
    marginTop: 0,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  settingsIcon: {
    fontSize: 20,
    marginRight: spacing.sm,
  },
  settingsText: {
    ...typography.body,
    color: colors.textPrimary,
  },
});

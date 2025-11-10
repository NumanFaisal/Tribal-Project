import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { useI18n } from '../hooks/useI18n';
import { useGemini } from '../hooks/useGemini';
import { colors, spacing, borderRadius, typography } from '../theme/colors';
import Card from '../components/Card';
import Button from '../components/Button';

export default function TriageScreen() {
  const { t, lang } = useI18n();
  const { triage, loading } = useGemini();
  const [age, setAge] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [duration, setDuration] = useState('');
  const [fever, setFever] = useState(false);
  const [sex, setSex] = useState('other');
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async () => {
    if (!age || !symptoms.trim()) {
      setResult({ error: t('triage.error_missing_fields') || 'Please enter your age and symptoms.' });
      return;
    }

    const ageNum = parseInt(age);
    if (isNaN(ageNum) || ageNum < 0 || ageNum > 150) {
      setResult({ error: t('triage.error_invalid_age') || 'Please enter a valid age.' });
      return;
    }

    try {
      setResult(null); // Clear previous results
      const triageResult = await triage({
        age: ageNum,
        sex: sex,
        symptoms: symptoms.trim(),
        duration: duration || '1 day',
        fever: fever
      }, lang);
      setResult(triageResult);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : t('triage.error_analysis') || 'Could not analyze symptoms. Please check your API key and try again.';
      setResult({ error: errorMessage });
    }
  };

  const getRiskColor = (risk: string) => {
    if (risk === 'low') return colors.accent;
    if (risk === 'medium') return colors.warning;
    return colors.error;
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('triage.title')}</Text>
        <Text style={styles.subtitle}>Describe your symptoms for assessment</Text>
      </View>

      <Card style={styles.formCard}>
        <Text style={styles.label}>{t('triage.age')}</Text>
        <TextInput
          style={styles.input}
          placeholder={t('triage.age') || 'Enter your age'}
          value={age}
          onChangeText={setAge}
          keyboardType="number-pad"
          placeholderTextColor={colors.textDisabled}
        />

        <Text style={styles.label}>{t('triage.symptoms') || 'Symptoms'}</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder={t('triage.symptoms_placeholder') || 'Describe your symptoms in detail'}
          value={symptoms}
          onChangeText={setSymptoms}
          multiline
          placeholderTextColor={colors.textDisabled}
        />

        <Text style={styles.label}>{t('triage.duration') || 'Duration'}</Text>
        <TextInput
          style={styles.input}
          placeholder={t('triage.duration_placeholder') || 'How long have you had these symptoms? (e.g., 2 days, 1 week)'}
          value={duration}
          onChangeText={setDuration}
          placeholderTextColor={colors.textDisabled}
        />

        <View style={styles.checkboxContainer}>
          <TouchableOpacity 
            style={styles.checkbox}
            onPress={() => setFever(!fever)}
          >
            <Text style={styles.checkboxText}>{fever ? '☑️' : '☐'} {t('triage.fever') || 'Do you have fever?'}</Text>
          </TouchableOpacity>
        </View>

        <Button
          title={loading ? (t('common.loading') || 'Analyzing...') : (t('triage.submit') || 'Analyze Symptoms')}
          onPress={handleSubmit}
          disabled={loading || !age || !symptoms.trim()}
          fullWidth
          loading={loading}
        />
      </Card>

      {result && !result.error && (
        <Card style={styles.resultCard}>
          <View style={[styles.riskBadge, { backgroundColor: getRiskColor(result.risk) }]}>
            <Text style={styles.riskText}>
              {t(`triage.risk_${result.risk}`)}
            </Text>
          </View>

          {result.what_to_do && result.what_to_do.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{t('triage.what_to_do')}</Text>
              {result.what_to_do.map((item: string, index: number) => (
                <Text key={index} style={styles.listItem}>• {item}</Text>
              ))}
            </View>
          )}

          {result.red_flags && result.red_flags.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{t('triage.red_flags')}</Text>
              {result.red_flags.map((item: string, index: number) => (
                <Text key={index} style={styles.warningItem}>⚠️ {item}</Text>
              ))}
            </View>
          )}

          {result.see_doctor && (
            <View style={styles.doctorAlert}>
              <Text style={styles.doctorText}>{t('triage.see_doctor')}</Text>
            </View>
          )}
        </Card>
      )}

      {result && result.error && (
        <Card style={styles.errorCard}>
          <Text style={styles.errorText}>{result.error}</Text>
        </Card>
      )}

      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>{t('common.disclaimer')}</Text>
      </View>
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
    backgroundColor: colors.warning,
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
  },
  title: {
    ...typography.h2,
    color: colors.white,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.white,
    opacity: 0.9,
  },
  formCard: {
    margin: spacing.lg,
    marginTop: spacing.md,
  },
  label: {
    ...typography.body,
    marginBottom: spacing.sm,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  input: {
    backgroundColor: colors.surfaceVariant,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...typography.body,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  resultCard: {
    margin: spacing.lg,
    marginTop: 0,
  },
  riskBadge: {
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
  },
  riskText: {
    ...typography.h3,
    color: colors.white,
    textAlign: 'center',
  },
  section: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.sm,
    color: colors.textPrimary,
  },
  listItem: {
    ...typography.bodySmall,
    lineHeight: 22,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  warningItem: {
    ...typography.bodySmall,
    lineHeight: 22,
    color: colors.error,
    marginBottom: spacing.xs,
  },
  doctorAlert: {
    backgroundColor: colors.error + '20',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.error,
    marginTop: spacing.sm,
  },
  doctorText: {
    ...typography.body,
    color: colors.error,
    fontWeight: '600',
  },
  errorCard: {
    margin: spacing.lg,
    marginTop: 0,
    backgroundColor: colors.error + '20',
    borderColor: colors.error,
    borderWidth: 1,
  },
  errorText: {
    ...typography.body,
    color: colors.error,
  },
  disclaimer: {
    margin: spacing.lg,
    marginTop: 0,
    padding: spacing.md,
    backgroundColor: colors.warning + '20',
    borderRadius: borderRadius.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.warning,
  },
  disclaimerText: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  checkboxContainer: {
    marginBottom: spacing.md,
  },
  checkbox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
  },
  checkboxText: {
    ...typography.body,
    color: colors.textPrimary,
    marginLeft: spacing.sm,
  },
});

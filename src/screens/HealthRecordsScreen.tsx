import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { useI18n } from '../hooks/useI18n';
import { colors, spacing, borderRadius, typography } from '../theme/colors';
import Card from '../components/Card';
import Button from '../components/Button';

interface HealthRecord {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'consultation' | 'medication' | 'symptom' | 'test' | 'other';
}

export default function HealthRecordsScreen() {
  const { t } = useI18n();
  const [records, setRecords] = useState<HealthRecord[]>([]);
  const [recordsLoaded, setRecordsLoaded] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<HealthRecord['type']>('other');

  // Load records on mount
  useEffect(() => {
    const loadRecords = async () => {
      try {
        const { asyncStorage } = await import('../lib/storage');
        const stored = await asyncStorage.getString('health_records');
        if (stored) {
          setRecords(JSON.parse(stored));
        }
      } catch (error) {
        console.warn('Error loading health records:', error);
      } finally {
        setRecordsLoaded(true);
      }
    };
    loadRecords();
  }, []);

  const saveRecord = async () => {
    if (!title.trim()) return;
    
    const newRecord: HealthRecord = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      title: title.trim(),
      description: description.trim(),
      type,
    };
    
    const updated = [newRecord, ...records];
    setRecords(updated);
    try {
      const { asyncStorage } = await import('../lib/storage');
      await asyncStorage.set('health_records', JSON.stringify(updated));
    } catch (error) {
      console.warn('Error saving health records:', error);
    }
    setTitle('');
    setDescription('');
    setType('other');
    setShowForm(false);
  };

  const deleteRecord = async (id: string) => {
    const updated = records.filter(r => r.id !== id);
    setRecords(updated);
    try {
      const { asyncStorage } = await import('../lib/storage');
      await asyncStorage.set('health_records', JSON.stringify(updated));
    } catch (error) {
      console.warn('Error deleting health record:', error);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const typeColors = {
    consultation: colors.primary,
    medication: colors.accent,
    symptom: colors.warning,
    test: colors.info,
    other: colors.textSecondary,
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('records.title')}</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowForm(!showForm)}
        >
          <Text style={styles.addButtonText}>{showForm ? '✕' : '+'}</Text>
        </TouchableOpacity>
      </View>

      {showForm && (
        <Card style={styles.form}>
          <Text style={styles.formTitle}>{t('records.add_record')}</Text>
          <TextInput
            style={styles.input}
            placeholder={t('records.title_placeholder')}
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder={t('records.description_placeholder')}
            value={description}
            onChangeText={setDescription}
            multiline
          />
          <View style={styles.typeSelector}>
            {(['consultation', 'medication', 'symptom', 'test', 'other'] as const).map((typeKey) => (
              <TouchableOpacity
                key={typeKey}
                style={[
                  styles.typeButton,
                  type === typeKey && { backgroundColor: typeColors[typeKey] },
                ]}
                onPress={() => setType(typeKey)}
              >
                <Text style={[
                  styles.typeButtonText,
                  type === typeKey && styles.typeButtonTextActive,
                ]}>
                  {t('records.type_' + typeKey)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Button title={t('records.save')} onPress={saveRecord} fullWidth />
        </Card>
      )}

      {records.length === 0 ? (
        <Card>
          <Text style={styles.emptyText}>{t('records.no_records')}</Text>
        </Card>
      ) : (
        <FlatList
          data={records}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card style={styles.recordCard}>
              <View style={styles.recordHeader}>
                <View style={[styles.typeBadge, { backgroundColor: typeColors[item.type] }]}>
                  <Text style={styles.typeBadgeText}>{t('records.type_' + item.type)}</Text>
                </View>
                <Text style={styles.recordDate}>{formatDate(item.date)}</Text>
              </View>
              <Text style={styles.recordTitle}>{item.title}</Text>
              {item.description ? (
                <Text style={styles.recordDescription}>{item.description}</Text>
              ) : null}
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteRecord(item.id)}
              >
                <Text style={styles.deleteButtonText}>{t('records.delete')}</Text>
              </TouchableOpacity>
            </Card>
          )}
          scrollEnabled={false}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.primary,
  },
  title: {
    ...typography.h2,
    color: colors.white,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.round,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    fontSize: 24,
    color: colors.primary,
    fontWeight: '600',
  },
  form: {
    margin: spacing.lg,
    marginTop: spacing.md,
  },
  formTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
  },
  input: {
    backgroundColor: colors.surfaceVariant,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...typography.body,
    borderWidth: 1,
    borderColor: colors.border,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  typeSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  typeButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surfaceVariant,
    borderWidth: 1,
    borderColor: colors.border,
  },
  typeButtonText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
  },
  typeButtonTextActive: {
    color: colors.white,
  },
  emptyText: {
    ...typography.body,
    textAlign: 'center',
    color: colors.textSecondary,
    padding: spacing.xl,
  },
  recordCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  recordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  typeBadge: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  typeBadgeText: {
    ...typography.caption,
    color: colors.white,
    fontWeight: '600',
  },
  recordDate: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  recordTitle: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  recordDescription: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  deleteButton: {
    alignSelf: 'flex-start',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  deleteButtonText: {
    ...typography.bodySmall,
    color: colors.error,
  },
});


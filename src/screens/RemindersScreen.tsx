import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, FlatList, Switch } from 'react-native';
import { useI18n } from '../hooks/useI18n';
import { colors, spacing, borderRadius, typography } from '../theme/colors';
import Card from '../components/Card';
import Button from '../components/Button';
import { asyncStorage } from '../lib/storage';

interface Reminder {
  id: string;
  title: string;
  time: string;
  days: string[];
  enabled: boolean;
  type: 'medicine' | 'appointment' | 'checkup' | 'other';
}

export default function RemindersScreen() {
  const { t } = useI18n();
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [remindersLoaded, setRemindersLoaded] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [type, setType] = useState<Reminder['type']>('other');
  const [selectedDays, setSelectedDays] = useState<string[]>([]);

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  // Load reminders on mount
  useEffect(() => {
    const loadReminders = async () => {
      try {
        const stored = await asyncStorage.getString('reminders');
        if (stored) {
          setReminders(JSON.parse(stored));
        }
      } catch (error) {
        console.warn('Error loading reminders:', error);
      } finally {
        setRemindersLoaded(true);
      }
    };
    loadReminders();
  }, []);

  const saveReminder = async () => {
    if (!title.trim() || !time.trim()) return;
    
    const newReminder: Reminder = {
      id: Date.now().toString(),
      title: title.trim(),
      time: time.trim(),
      days: selectedDays,
      enabled: true,
      type,
    };
    
    const updated = [...reminders, newReminder];
    setReminders(updated);
    try {
      await asyncStorage.set('reminders', JSON.stringify(updated));
    } catch (error) {
      console.warn('Error saving reminder:', error);
    }
    setTitle('');
    setTime('');
    setType('other');
    setSelectedDays([]);
    setShowForm(false);
  };

  const deleteReminder = async (id: string) => {
    const updated = reminders.filter(r => r.id !== id);
    setReminders(updated);
    try {
      await asyncStorage.set('reminders', JSON.stringify(updated));
    } catch (error) {
      console.warn('Error deleting reminder:', error);
    }
  };

  const toggleReminder = async (id: string) => {
    const updated = reminders.map(r =>
      r.id === id ? { ...r, enabled: !r.enabled } : r
    );
    setReminders(updated);
    try {
      await asyncStorage.set('reminders', JSON.stringify(updated));
    } catch (error) {
      console.warn('Error updating reminder:', error);
    }
  };

  const toggleDay = (day: string) => {
    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter(d => d !== day));
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  const typeColors = {
    medicine: colors.accent,
    appointment: colors.info,
    checkup: colors.warning,
    other: colors.textSecondary,
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('reminders.title')}</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowForm(!showForm)}
        >
          <Text style={styles.addButtonText}>{showForm ? '✕' : '+'}</Text>
        </TouchableOpacity>
      </View>

      {showForm && (
        <Card style={styles.form}>
          <Text style={styles.formTitle}>{t('reminders.add_reminder')}</Text>
          <TextInput
            style={styles.input}
            placeholder={t('reminders.title_placeholder')}
            value={title}
            onChangeText={setTitle}
            placeholderTextColor={colors.textDisabled}
          />
          <TextInput
            style={styles.input}
            placeholder={t('reminders.time_placeholder')}
            value={time}
            onChangeText={setTime}
            placeholderTextColor={colors.textDisabled}
          />
          <View style={styles.typeSelector}>
            {(['medicine', 'appointment', 'checkup', 'other'] as const).map((typeKey) => (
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
                  {t('reminders.type_' + typeKey)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.daysSelector}>
            <Text style={styles.daysLabel}>{t('reminders.repeat_days')}</Text>
            <View style={styles.daysGrid}>
              {days.map((day) => (
                <TouchableOpacity
                  key={day}
                  style={[
                    styles.dayButton,
                    selectedDays.includes(day) && styles.dayButtonActive,
                  ]}
                  onPress={() => toggleDay(day)}
                >
                  <Text style={[
                    styles.dayButtonText,
                    selectedDays.includes(day) && styles.dayButtonTextActive,
                  ]}>
                    {day}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <Button title={t('reminders.save')} onPress={saveReminder} fullWidth />
        </Card>
      )}

      {!remindersLoaded ? (
        <Card>
          <Text style={styles.emptyText}>{t('common.loading')}</Text>
        </Card>
      ) : reminders.length === 0 ? (
        <Card>
          <Text style={styles.emptyText}>{t('reminders.no_reminders')}</Text>
        </Card>
      ) : (
        <FlatList
          data={reminders}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card style={styles.reminderCard}>
              <View style={[styles.reminderCardContent, !item.enabled && styles.reminderCardDisabled]}>
                <View style={styles.reminderHeader}>
                  <View style={[styles.typeBadge, { backgroundColor: typeColors[item.type] }]}>
                    <Text style={styles.typeBadgeText}>{t('reminders.type_' + item.type)}</Text>
                  </View>
                  <Switch
                    value={item.enabled}
                    onValueChange={() => toggleReminder(item.id)}
                  />
                </View>
                <Text style={styles.reminderTitle}>{item.title}</Text>
                <Text style={styles.reminderTime}>⏰ {item.time}</Text>
                {item.days.length > 0 && (
                  <Text style={styles.reminderDays}>
                    {t('reminders.repeats')}: {item.days.join(', ')}
                  </Text>
                )}
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => deleteReminder(item.id)}
                >
                  <Text style={styles.deleteButtonText}>{t('reminders.delete')}</Text>
                </TouchableOpacity>
              </View>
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
    backgroundColor: colors.warning,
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
    color: colors.warning,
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
  daysSelector: {
    marginBottom: spacing.md,
  },
  daysLabel: {
    ...typography.bodySmall,
    marginBottom: spacing.sm,
    color: colors.textSecondary,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  dayButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surfaceVariant,
    borderWidth: 1,
    borderColor: colors.border,
    minWidth: 40,
    alignItems: 'center',
  },
  dayButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  dayButtonText: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  dayButtonTextActive: {
    color: colors.white,
  },
  emptyText: {
    ...typography.body,
    textAlign: 'center',
    color: colors.textSecondary,
    padding: spacing.xl,
  },
  reminderCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  reminderCardContent: {
    opacity: 1,
  },
  reminderCardDisabled: {
    opacity: 0.5,
  },
  reminderHeader: {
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
  reminderTitle: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  reminderTime: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  reminderDays: {
    ...typography.caption,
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

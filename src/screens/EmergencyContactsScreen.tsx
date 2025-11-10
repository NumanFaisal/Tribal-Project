import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, FlatList, Linking } from 'react-native';
import { useI18n } from '../hooks/useI18n';
import { colors, spacing, borderRadius, typography } from '../theme/colors';
import Card from '../components/Card';
import Button from '../components/Button';
import { asyncStorage } from '../lib/storage';

interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relation: string;
  isPrimary: boolean;
}

export default function EmergencyContactsScreen() {
  const { t } = useI18n();
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [contactsLoaded, setContactsLoaded] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relation, setRelation] = useState('');

  // Load contacts on mount
  useEffect(() => {
    const loadContacts = async () => {
      try {
        const stored = await asyncStorage.getString('emergency_contacts');
        if (stored) {
          setContacts(JSON.parse(stored));
        }
      } catch (error) {
        console.warn('Error loading emergency contacts:', error);
      } finally {
        setContactsLoaded(true);
      }
    };
    loadContacts();
  }, []);

  const saveContact = async () => {
    if (!name.trim() || !phone.trim()) return;
    
    const newContact: EmergencyContact = {
      id: Date.now().toString(),
      name: name.trim(),
      phone: phone.trim(),
      relation: relation.trim() || t('emergency.family'),
      isPrimary: contacts.length === 0,
    };
    
    const updated = [...contacts, newContact];
    setContacts(updated);
    try {
      await asyncStorage.set('emergency_contacts', JSON.stringify(updated));
    } catch (error) {
      console.warn('Error saving emergency contact:', error);
    }
    setName('');
    setPhone('');
    setRelation('');
    setShowForm(false);
  };

  const deleteContact = async (id: string) => {
    const updated = contacts.filter(c => c.id !== id);
    setContacts(updated);
    try {
      await asyncStorage.set('emergency_contacts', JSON.stringify(updated));
    } catch (error) {
      console.warn('Error deleting emergency contact:', error);
    }
  };

  const setPrimary = async (id: string) => {
    const updated = contacts.map(c => ({
      ...c,
      isPrimary: c.id === id,
    }));
    setContacts(updated);
    try {
      await asyncStorage.set('emergency_contacts', JSON.stringify(updated));
    } catch (error) {
      console.warn('Error updating primary contact:', error);
    }
  };

  const callContact = (phone: string) => {
    Linking.openURL(`tel:${phone}`);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('emergency.title')}</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowForm(!showForm)}
        >
          <Text style={styles.addButtonText}>{showForm ? '✕' : '+'}</Text>
        </TouchableOpacity>
      </View>

      {showForm && (
        <Card style={styles.form}>
          <Text style={styles.formTitle}>{t('emergency.add_contact')}</Text>
          <TextInput
            style={styles.input}
            placeholder={t('emergency.name')}
            value={name}
            onChangeText={setName}
            placeholderTextColor={colors.textDisabled}
          />
          <TextInput
            style={styles.input}
            placeholder={t('emergency.phone')}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholderTextColor={colors.textDisabled}
          />
          <TextInput
            style={styles.input}
            placeholder={t('emergency.relation')}
            value={relation}
            onChangeText={setRelation}
            placeholderTextColor={colors.textDisabled}
          />
          <Button title={t('emergency.save')} onPress={saveContact} fullWidth />
        </Card>
      )}

      {!contactsLoaded ? (
        <Card>
          <Text style={styles.emptyText}>{t('common.loading')}</Text>
        </Card>
      ) : contacts.length === 0 ? (
        <Card>
          <Text style={styles.emptyText}>{t('emergency.no_contacts')}</Text>
        </Card>
      ) : (
        <FlatList
          data={contacts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card style={styles.contactCard}>
              <View style={styles.contactHeader}>
                <View>
                  <Text style={styles.contactName}>
                    {item.name} {item.isPrimary && '⭐'}
                  </Text>
                  <Text style={styles.contactRelation}>{item.relation}</Text>
                  <Text style={styles.contactPhone}>{item.phone}</Text>
                </View>
              </View>
              <View style={styles.contactActions}>
                <TouchableOpacity
                  style={styles.callButton}
                  onPress={() => callContact(item.phone)}
                >
                  <Text style={styles.callButtonText}>📞 {t('emergency.call')}</Text>
                </TouchableOpacity>
                {!item.isPrimary && (
                  <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={() => setPrimary(item.id)}
                  >
                    <Text style={styles.primaryButtonText}>{t('emergency.set_primary')}</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => deleteContact(item.id)}
                >
                  <Text style={styles.deleteButtonText}>{t('emergency.delete')}</Text>
                </TouchableOpacity>
              </View>
            </Card>
          )}
          scrollEnabled={false}
        />
      )}

      <Card style={styles.emergencyCard}>
        <Text style={styles.emergencyTitle}>🚨 {t('emergency.emergency_number')}</Text>
        <TouchableOpacity
          style={styles.emergencyButton}
          onPress={() => Linking.openURL('tel:108')}
        >
          <Text style={styles.emergencyButtonText}>108 - {t('emergency.ambulance')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.emergencyButton}
          onPress={() => Linking.openURL('tel:102')}
        >
          <Text style={styles.emergencyButtonText}>102 - {t('emergency.medical_help')}</Text>
        </TouchableOpacity>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.error,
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
    color: colors.error,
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
  emptyText: {
    ...typography.body,
    textAlign: 'center',
    color: colors.textSecondary,
    padding: spacing.xl,
  },
  contactCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  contactHeader: {
    marginBottom: spacing.md,
  },
  contactName: {
    ...typography.h3,
    marginBottom: spacing.xs,
  },
  contactRelation: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  contactPhone: {
    ...typography.body,
    color: colors.primary,
    fontWeight: '600',
  },
  contactActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  callButton: {
    backgroundColor: colors.accent,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    flex: 1,
    minWidth: '45%',
  },
  callButtonText: {
    ...typography.bodySmall,
    color: colors.white,
    fontWeight: '600',
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: colors.warning,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    flex: 1,
    minWidth: '45%',
  },
  primaryButtonText: {
    ...typography.bodySmall,
    color: colors.white,
    fontWeight: '600',
    textAlign: 'center',
  },
  deleteButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  deleteButtonText: {
    ...typography.bodySmall,
    color: colors.error,
  },
  emergencyCard: {
    margin: spacing.lg,
    backgroundColor: colors.error + '10',
    borderColor: colors.error,
    borderWidth: 2,
  },
  emergencyTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
    color: colors.error,
  },
  emergencyButton: {
    backgroundColor: colors.error,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
  },
  emergencyButtonText: {
    ...typography.body,
    color: colors.white,
    fontWeight: '600',
    textAlign: 'center',
  },
});

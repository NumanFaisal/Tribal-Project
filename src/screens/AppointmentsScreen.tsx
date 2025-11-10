import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { useI18n } from '../hooks/useI18n';
import { colors, spacing, borderRadius, typography } from '../theme/colors';
import Card from '../components/Card';
import Button from '../components/Button';
import { asyncStorage } from '../lib/storage';

interface Appointment {
  id: string;
  doctorName: string;
  date: string;
  time: string;
  reason: string;
  location: string;
  status: 'upcoming' | 'completed' | 'cancelled';
}

export default function AppointmentsScreen() {
  const { t } = useI18n();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [appointmentsLoaded, setAppointmentsLoaded] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [doctorName, setDoctorName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [reason, setReason] = useState('');
  const [location, setLocation] = useState('');

  // Load appointments on mount
  useEffect(() => {
    const loadAppointments = async () => {
      try {
        const stored = await asyncStorage.getString('appointments');
        if (stored) {
          setAppointments(JSON.parse(stored));
        }
      } catch (error) {
        console.warn('Error loading appointments:', error);
      } finally {
        setAppointmentsLoaded(true);
      }
    };
    loadAppointments();
  }, []);

  const saveAppointment = async () => {
    if (!doctorName.trim() || !date.trim() || !time.trim()) {
      alert(t('appointments.fill_required') || 'Please fill in doctor name, date, and time.');
      return;
    }
    
    try {
      const newAppointment: Appointment = {
        id: Date.now().toString(),
        doctorName: doctorName.trim(),
        date: date.trim(),
        time: time.trim(),
        reason: reason.trim(),
        location: location.trim(),
        status: 'upcoming',
      };
      
      const updated = [newAppointment, ...appointments];
      setAppointments(updated);
      await asyncStorage.set('appointments', JSON.stringify(updated));
      setDoctorName('');
      setDate('');
      setTime('');
      setReason('');
      setLocation('');
      setShowForm(false);
    } catch (error) {
      console.error('Error saving appointment:', error);
      alert('Failed to save appointment. Please try again.');
    }
  };

  const deleteAppointment = async (id: string) => {
    const updated = appointments.filter(a => a.id !== id);
    setAppointments(updated);
    try {
      await asyncStorage.set('appointments', JSON.stringify(updated));
    } catch (error) {
      console.warn('Error deleting appointment:', error);
    }
  };

  const updateStatus = async (id: string, status: Appointment['status']) => {
    const updated = appointments.map(a =>
      a.id === id ? { ...a, status } : a
    );
    setAppointments(updated);
    try {
      await asyncStorage.set('appointments', JSON.stringify(updated));
    } catch (error) {
      console.warn('Error updating appointment status:', error);
    }
  };

  const getStatusColor = (status: Appointment['status']) => {
    switch (status) {
      case 'upcoming': return colors.info;
      case 'completed': return colors.accent;
      case 'cancelled': return colors.textSecondary;
    }
  };

  const upcoming = appointments.filter(a => a.status === 'upcoming');
  const past = appointments.filter(a => a.status !== 'upcoming');

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('appointments.title')}</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowForm(!showForm)}
        >
          <Text style={styles.addButtonText}>{showForm ? '✕' : '+'}</Text>
        </TouchableOpacity>
      </View>

      {showForm && (
        <Card style={styles.form}>
          <Text style={styles.formTitle}>{t('appointments.add_appointment')}</Text>
          <TextInput
            style={styles.input}
            placeholder={t('appointments.doctor_name')}
            value={doctorName}
            onChangeText={setDoctorName}
            placeholderTextColor={colors.textDisabled}
          />
          <TextInput
            style={styles.input}
            placeholder={t('appointments.date')}
            value={date}
            onChangeText={setDate}
            placeholderTextColor={colors.textDisabled}
          />
          <TextInput
            style={styles.input}
            placeholder={t('appointments.time')}
            value={time}
            onChangeText={setTime}
            placeholderTextColor={colors.textDisabled}
          />
          <TextInput
            style={styles.input}
            placeholder={t('appointments.reason')}
            value={reason}
            onChangeText={setReason}
            placeholderTextColor={colors.textDisabled}
          />
          <TextInput
            style={styles.input}
            placeholder={t('appointments.location')}
            value={location}
            onChangeText={setLocation}
            placeholderTextColor={colors.textDisabled}
          />
          <Button title={t('appointments.save')} onPress={saveAppointment} fullWidth />
        </Card>
      )}

      {!appointmentsLoaded ? (
        <Card>
          <Text style={styles.emptyText}>{t('common.loading')}</Text>
        </Card>
      ) : (
        <>
          {upcoming.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{t('appointments.upcoming')}</Text>
              <FlatList
                data={upcoming}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <AppointmentCard
                    item={item}
                    onDelete={deleteAppointment}
                    onUpdateStatus={updateStatus}
                    t={t}
                  />
                )}
                scrollEnabled={false}
              />
            </View>
          )}

          {past.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{t('appointments.past')}</Text>
              <FlatList
                data={past}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <AppointmentCard
                    item={item}
                    onDelete={deleteAppointment}
                    onUpdateStatus={updateStatus}
                    t={t}
                  />
                )}
                scrollEnabled={false}
              />
            </View>
          )}

          {appointments.length === 0 && (
            <Card>
              <Text style={styles.emptyText}>{t('appointments.no_appointments')}</Text>
            </Card>
          )}
        </>
      )}
    </ScrollView>
  );
}

function AppointmentCard({
  item,
  onDelete,
  onUpdateStatus,
  t,
}: {
  item: Appointment;
  onDelete: (id: string) => void;
  onUpdateStatus: (id: string, status: Appointment['status']) => void;
  t: (key: string) => string;
}) {
  const statusColor = item.status === 'upcoming' ? colors.info :
    item.status === 'completed' ? colors.accent : colors.textSecondary;

  return (
    <Card style={styles.appointmentCard}>
      <View style={styles.appointmentHeader}>
        <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
          <Text style={styles.statusText}>{t('appointments.status_' + item.status)}</Text>
        </View>
      </View>
      <Text style={styles.doctorName}>{item.doctorName}</Text>
      <Text style={styles.appointmentDate}>📅 {item.date} at {item.time}</Text>
      {item.location ? (
        <Text style={styles.appointmentLocation}>📍 {item.location}</Text>
      ) : null}
      {item.reason ? (
        <Text style={styles.appointmentReason}>{item.reason}</Text>
      ) : null}
      <View style={styles.appointmentActions}>
        {item.status === 'upcoming' && (
          <>
            <TouchableOpacity
              style={styles.completeButton}
              onPress={() => onUpdateStatus(item.id, 'completed')}
            >
              <Text style={styles.completeButtonText}>{t('appointments.mark_completed')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => onUpdateStatus(item.id, 'cancelled')}
            >
              <Text style={styles.cancelButtonText}>{t('appointments.cancel')}</Text>
            </TouchableOpacity>
          </>
        )}
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(item.id)}
        >
          <Text style={styles.deleteButtonText}>{t('appointments.delete')}</Text>
        </TouchableOpacity>
      </View>
    </Card>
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
    backgroundColor: colors.info,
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
    color: colors.info,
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
  section: {
    padding: spacing.lg,
    paddingTop: 0,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
    color: colors.textPrimary,
  },
  appointmentCard: {
    marginBottom: spacing.md,
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: spacing.sm,
  },
  statusBadge: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  statusText: {
    ...typography.caption,
    color: colors.white,
    fontWeight: '600',
  },
  doctorName: {
    ...typography.h3,
    marginBottom: spacing.xs,
  },
  appointmentDate: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  appointmentLocation: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  appointmentReason: {
    ...typography.body,
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  appointmentActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  completeButton: {
    backgroundColor: colors.accent,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
  },
  completeButtonText: {
    ...typography.bodySmall,
    color: colors.white,
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: colors.warning,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
  },
  cancelButtonText: {
    ...typography.bodySmall,
    color: colors.white,
    fontWeight: '600',
  },
  deleteButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  deleteButtonText: {
    ...typography.bodySmall,
    color: colors.error,
  },
  emptyText: {
    ...typography.body,
    textAlign: 'center',
    color: colors.textSecondary,
    padding: spacing.xl,
  },
});

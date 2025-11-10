import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useI18n } from '../hooks/useI18n';
import { useMedicineStore } from '../stores/medicineStore';

export default function MedicinesScreen() {
  const { t } = useI18n();
  const { medicines } = useMedicineStore();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('medicines.title')}</Text>

      {medicines.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>{t('medicines.no_medicines')}</Text>
        </View>
      ) : (
        <FlatList
          data={medicines}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.medicineCard}>
              <Text style={styles.medicineName}>{item.name}</Text>
              <Text style={styles.medicineDosage}>{item.dosage}</Text>
            </View>
          )}
        />
      )}

      <TouchableOpacity style={styles.addButton}>
        <Text style={styles.addButtonText}>+ {t('medicines.add')}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2c3e50'
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  emptyText: {
    fontSize: 16,
    color: '#95a5a6'
  },
  medicineCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12
  },
  medicineName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4
  },
  medicineDosage: {
    fontSize: 14,
    color: '#7f8c8d'
  },
  addButton: {
    backgroundColor: '#3498db',
    padding: 16,
    borderRadius: 8,
    marginTop: 16
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center'
  }
});

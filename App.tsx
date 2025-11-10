import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import AppNavigator from './src/navigation/AppNavigator';
import './src/i18n';
import { useMedicineStore } from './src/stores/medicineStore';
import { useSettingsStore } from './src/stores/settingsStore';

export default function App() {
  const loadMedicines = useMedicineStore(state => state.loadMedicines);
  const initializeSettings = useSettingsStore(state => state.initialize);

  useEffect(() => {
    // Initialize stores
    initializeSettings();
    loadMedicines();
  }, [initializeSettings, loadMedicines]);

  return (
    <>
      <AppNavigator />
      <StatusBar style="auto" />
    </>
  );
}

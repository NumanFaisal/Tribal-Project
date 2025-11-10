import React, { useState, useEffect } from 'react';
import { Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OnboardingScreen from '../screens/OnboardingScreen';
import HomeScreen from '../screens/HomeScreen';
import AIChatScreen from '../screens/AIChatScreen';
import TriageScreen from '../screens/TriageScreen';
import VideoCallScreen from '../screens/VideoCallScreen';
import MedicinesScreen from '../screens/MedicinesScreen';
import GuidesScreen from '../screens/GuidesScreen';
import SettingsScreen from '../screens/SettingsScreen';
import HealthRecordsScreen from '../screens/HealthRecordsScreen';
import EmergencyContactsScreen from '../screens/EmergencyContactsScreen';
import AppointmentsScreen from '../screens/AppointmentsScreen';
import RemindersScreen from '../screens/RemindersScreen';
import { storage, asyncStorage } from '../lib/storage';
import { colors } from '../theme/colors';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [showOnboarding, setShowOnboarding] = useState(true);

  useEffect(() => {
    // Load onboarding status asynchronously
    const loadOnboardingStatus = async () => {
      try {
        if (Platform.OS === 'web') {
          const completed = storage.getBoolean('onboarding_completed');
          setShowOnboarding(!completed);
        } else {
          // For native, use AsyncStorage directly
          const { asyncStorage } = await import('../lib/storage');
          const completed = await asyncStorage.getBoolean('onboarding_completed');
          setShowOnboarding(!completed);
        }
      } catch (error) {
        console.warn('Error loading onboarding status:', error);
        // Default to showing onboarding on error
        setShowOnboarding(true);
      }
    };
    loadOnboardingStatus();
  }, []);

  const handleOnboardingComplete = async () => {
    try {
      if (Platform.OS === 'web') {
        storage.set('onboarding_completed', true);
      } else {
        await asyncStorage.set('onboarding_completed', true);
      }
      setShowOnboarding(false);
    } catch (error) {
      console.warn('Error saving onboarding status:', error);
      setShowOnboarding(false);
    }
  };

  if (showOnboarding) {
    return <OnboardingScreen onComplete={handleOnboardingComplete} />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.primary },
          headerTintColor: colors.white,
          headerTitleStyle: { fontWeight: '600' },
          headerShown: false,
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="AIChat" 
          component={AIChatScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Triage" 
          component={TriageScreen} 
          options={{ headerShown: true, title: 'Symptom Triage' }}
        />
        <Stack.Screen 
          name="VideoCall" 
          component={VideoCallScreen} 
          options={{ headerShown: true, title: 'Video Call' }}
        />
        <Stack.Screen 
          name="Medicines" 
          component={MedicinesScreen} 
          options={{ headerShown: true, title: 'My Medicines' }}
        />
        <Stack.Screen 
          name="Guides" 
          component={GuidesScreen} 
          options={{ headerShown: true, title: 'Health Guides' }}
        />
        <Stack.Screen 
          name="Settings" 
          component={SettingsScreen} 
          options={{ headerShown: true, title: 'Settings' }}
        />
        <Stack.Screen 
          name="HealthRecords" 
          component={HealthRecordsScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="EmergencyContacts" 
          component={EmergencyContactsScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Appointments" 
          component={AppointmentsScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Reminders" 
          component={RemindersScreen} 
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

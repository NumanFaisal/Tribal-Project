// Platform-agnostic storage wrapper
// Uses AsyncStorage for Expo Go compatibility (no native modules required)

import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Storage {
  getString(key: string): string | undefined;
  getNumber(key: string): number | undefined;
  getBoolean(key: string): boolean | undefined;
  set(key: string, value: string | number | boolean): void;
  clearAll(): void;
}

// Async storage implementation
class ExpoStorage {
  async getString(key: string): Promise<string | undefined> {
    try {
      if (Platform.OS === 'web') {
        if (typeof window === 'undefined' || !window.localStorage) {
          return undefined;
        }
        const value = localStorage.getItem(key);
        return value !== null ? value : undefined;
      } else {
        const value = await AsyncStorage.getItem(key);
        return value !== null ? value : undefined;
      }
    } catch (error) {
      console.warn('Storage getString error:', error);
      return undefined;
    }
  }

  async getNumber(key: string): Promise<number | undefined> {
    try {
      const value = await this.getString(key);
      return value !== undefined ? parseFloat(value) : undefined;
    } catch (error) {
      console.warn('Storage getNumber error:', error);
      return undefined;
    }
  }

  async getBoolean(key: string): Promise<boolean | undefined> {
    try {
      const value = await this.getString(key);
      return value !== undefined ? value === 'true' : undefined;
    } catch (error) {
      console.warn('Storage getBoolean error:', error);
      return undefined;
    }
  }

  async set(key: string, value: string | number | boolean): Promise<void> {
    try {
      const stringValue = String(value);
      if (Platform.OS === 'web') {
        if (typeof window !== 'undefined' && window.localStorage) {
          localStorage.setItem(key, stringValue);
        }
      } else {
        await AsyncStorage.setItem(key, stringValue);
      }
    } catch (error) {
      console.warn('Storage set error:', error);
    }
  }

  async clearAll(): Promise<void> {
    try {
      if (Platform.OS === 'web') {
        if (typeof window !== 'undefined' && window.localStorage) {
          localStorage.clear();
        }
      } else {
        await AsyncStorage.clear();
      }
    } catch (error) {
      console.warn('Storage clearAll error:', error);
    }
  }
}

// Create singleton instance
const asyncStorage = new ExpoStorage();

// Synchronous wrapper that uses in-memory cache for immediate reads
// Writes are still async but fire-and-forget
class SyncStorageWrapper implements Storage {
  private cache: Map<string, string> = new Map();
  private cacheInitialized: boolean = false;

  constructor() {
    this.initializeCache();
  }

  private async initializeCache() {
    if (Platform.OS === 'web') {
      // For web, load from localStorage immediately
      if (typeof window !== 'undefined' && window.localStorage) {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key) {
            this.cache.set(key, localStorage.getItem(key) || '');
          }
        }
      }
      this.cacheInitialized = true;
    } else {
      // For native, we'll load on-demand
      // Mark as initialized to prevent blocking
      this.cacheInitialized = true;
    }
  }

  getString(key: string): string | undefined {
    // Return from cache if available (works for web)
    if (this.cache.has(key)) {
      return this.cache.get(key);
    }
    // For native, this will return undefined initially
    // Components should use asyncStorage directly for initial load
    return undefined;
  }

  getNumber(key: string): number | undefined {
    const value = this.getString(key);
    return value !== undefined ? parseFloat(value) : undefined;
  }

  getBoolean(key: string): boolean | undefined {
    const value = this.getString(key);
    return value !== undefined ? value === 'true' : undefined;
  }

  set(key: string, value: string | number | boolean): void {
    const stringValue = String(value);
    // Update cache immediately for synchronous reads
    this.cache.set(key, stringValue);
    // Write to storage asynchronously
    asyncStorage.set(key, value).catch(error => {
      console.warn('Async storage set error:', error);
    });
  }

  clearAll(): void {
    this.cache.clear();
    asyncStorage.clearAll().catch(error => {
      console.warn('Async storage clearAll error:', error);
    });
  }
}

// Export both sync and async interfaces
export const storage: Storage = new SyncStorageWrapper();
export { asyncStorage };

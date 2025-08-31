// src/hooks/useLocalStorage.ts
import { STORAGE_KEYS } from '@/config/constants';
import { LocalStorageManager } from '@/utils/storage/localStorage';
import { useState } from 'react';

export function useLocalStorage<T>(
  key: keyof typeof STORAGE_KEYS,
  defaultValue: T
): [T, (value: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    return LocalStorageManager.get(key, defaultValue);
  });

  const setValue = (value: T) => {
    try {
      setStoredValue(value);
      LocalStorageManager.set(key, value);
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
}

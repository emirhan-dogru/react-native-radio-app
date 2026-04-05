import {createMMKV} from 'react-native-mmkv';

export const storage = createMMKV({
  id: 'radio-app-v4-storage',
});

export const StorageService = {
  getString: (key: string): string | undefined => storage.getString(key),
  setString: (key: string, value: string): void => {
    storage.set(key, value);
  },
  getNumber: (key: string): number | undefined => storage.getNumber(key),
  setNumber: (key: string, value: number): void => {
    storage.set(key, value);
  },
  getBoolean: (key: string, fallback = false): boolean =>
    storage.getBoolean(key) ?? fallback,
  setBoolean: (key: string, value: boolean): void => {
    storage.set(key, value);
  },
  getObject: <T>(key: string): T | undefined => {
    const raw = storage.getString(key);
    if (!raw) {
      return undefined;
    }
    try {
      return JSON.parse(raw) as T;
    } catch {
      return undefined;
    }
  },
  setObject: <T>(key: string, value: T): void => {
    storage.set(key, JSON.stringify(value));
  },
  delete: (key: string): void => {
    storage.remove(key);
  },
  clearAll: (): void => {
    storage.clearAll();
  },
};

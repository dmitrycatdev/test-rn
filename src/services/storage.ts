import { createMMKV } from 'react-native-mmkv';
import { configurePersistable } from 'mobx-persist-store';

export const storage = createMMKV({ id: 'test-rn-app' });

let configured = false;

export function configurePersistence(): void {
  if (configured) {
    return;
  }
  configured = true;

  configurePersistable({
    storage: {
      setItem: (key, value) => storage.set(key, value),
      getItem: (key) => storage.getString(key) ?? null,
      removeItem: (key) => {
        storage.remove(key);
      },
    },
    stringify: true,
    debugMode: false,
  });
}

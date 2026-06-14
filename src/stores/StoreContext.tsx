import React, { createContext, useContext } from 'react';
import { RootStore } from './RootStore';
import { configurePersistence } from '../services/storage';

const StoreContext = createContext<RootStore | null>(null);

// сначала подключаем хранилище, иначе сторы не подтянут сохранённые данные
configurePersistence();

const rootStore = new RootStore();

export function StoreProvider({ children }: { children: React.ReactNode }) {
  return <StoreContext.Provider value={rootStore}>{children}</StoreContext.Provider>;
}

export function useStores(): RootStore {
  const store = useContext(StoreContext);
  if (!store) {
    throw new Error('useStores должен использоваться внутри <StoreProvider>');
  }
  return store;
}

export const useCatalog = () => useStores().catalog;
export const useCart = () => useStores().cart;
export const useAnalytics = () => useStores().analytics;
export const useSettings = () => useStores().settings;
export const useCheckout = () => useStores().checkout;

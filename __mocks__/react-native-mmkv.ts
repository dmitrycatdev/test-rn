
export function createMMKV() {
  const store = new Map<string, string>();
  return {
    set: (key: string, value: boolean | string | number) => {
      store.set(key, String(value));
    },
    getString: (key: string): string | undefined => store.get(key),
    getNumber: (key: string): number | undefined =>
      store.has(key) ? Number(store.get(key)) : undefined,
    getBoolean: (key: string): boolean | undefined =>
      store.has(key) ? store.get(key) === 'true' : undefined,
    contains: (key: string): boolean => store.has(key),
    remove: (key: string): boolean => store.delete(key),
    getAllKeys: (): string[] => [...store.keys()],
    clearAll: (): void => {
      store.clear();
    },
  };
}

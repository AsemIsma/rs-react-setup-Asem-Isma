import { useCallback, useEffect, useState } from 'react';

export function useLocalStorage<T>(key: string, initial: T, isT: (u: unknown) => u is T) {
  const read = useCallback((): T => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw == null) return initial;
      const parsed: unknown = JSON.parse(raw);
      return isT(parsed) ? parsed : initial;
    } catch {
      return initial;
    }
  }, [key, initial, isT]);

  const [value, setValue] = useState(read);

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore quota/private mode errors
    }
  }, [key, value]);

  return [value, setValue] as const;
}

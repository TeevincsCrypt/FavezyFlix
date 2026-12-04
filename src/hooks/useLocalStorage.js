import { useCallback, useState } from 'react';
import { readStorage, writeStorage } from '../lib/storage';

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => readStorage(key, initial));
  const update = useCallback(
    (next) => {
      setValue((prev) => {
        const resolved = typeof next === 'function' ? next(prev) : next;
        writeStorage(key, resolved);
        return resolved;
      });
    },
    [key],
  );
  return [value, update];
}

/** A persisted set of ids (My List, likes, reminders). */
export function useIdSet(key) {
  const [ids, setIds] = useLocalStorage(key, []);
  const has = useCallback((id) => ids.includes(id), [ids]);
  const toggle = useCallback(
    (id) => setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    [setIds],
  );
  return { ids, has, toggle };
}

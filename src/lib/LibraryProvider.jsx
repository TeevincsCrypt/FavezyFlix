import { createContext, useContext, useMemo } from 'react';
import { useIdSet } from '../hooks/useLocalStorage';

const LibraryCtx = createContext(null);

/** Shared, persisted viewer state: My List and likes. */
export function LibraryProvider({ children }) {
  const myList = useIdSet('ff:my-list');
  const liked = useIdSet('ff:liked');
  const value = useMemo(() => ({ myList, liked }), [myList, liked]);
  return <LibraryCtx.Provider value={value}>{children}</LibraryCtx.Provider>;
}

export function useLibrary() {
  const ctx = useContext(LibraryCtx);
  if (!ctx) throw new Error('useLibrary must be used inside <LibraryProvider>');
  return ctx;
}

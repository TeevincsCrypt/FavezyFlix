import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

/**
 * The show, page by page. Order = episode order for Next/Previous.
 * `episode` labels are shown in the bottom navigation bar.
 */
export const PAGES = [
  { id: 'home', path: '/', label: 'Home', title: 'The Prince of BNB' },
  { id: 'collection', path: '/collection', label: 'Collection', title: 'The Favezy Collection' },
  { id: 'character', path: '/main-character', label: 'Main Character', title: 'Meet the Main Character' },
  { id: 'birthday', path: '/birthday-special', label: 'Birthday Special', title: 'The Birthday Special' },
  { id: 'finale', path: '/finale', label: 'Finale', title: 'The Finale' },
];

const byPath = (pathname) => {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return PAGES.find((p) => p.path === clean) ?? PAGES[0];
};

const RouterCtx = createContext(null);

/** A tiny history-API router: real URLs, working back/forward buttons, no dependency. */
export function RouterProvider({ children }) {
  const [page, setPage] = useState(() => byPath(window.location.pathname));

  useEffect(() => {
    const onPop = () => setPage(byPath(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    document.title = `${page.title} · FAVEZYFLIX`;
  }, [page]);

  const go = useCallback((id, { replace = false } = {}) => {
    const target = PAGES.find((p) => p.id === id) ?? PAGES[0];
    if (target.path !== window.location.pathname) {
      window.history[replace ? 'replaceState' : 'pushState']({}, '', target.path);
    }
    setPage(target);
  }, []);

  const index = PAGES.indexOf(page);
  const value = useMemo(
    () => ({
      page,
      index,
      go,
      prev: index > 0 ? PAGES[index - 1] : null,
      next: index < PAGES.length - 1 ? PAGES[index + 1] : null,
    }),
    [page, index, go],
  );

  return <RouterCtx.Provider value={value}>{children}</RouterCtx.Provider>;
}

export function useRouter() {
  const ctx = useContext(RouterCtx);
  if (!ctx) throw new Error('useRouter must be used inside <RouterProvider>');
  return ctx;
}

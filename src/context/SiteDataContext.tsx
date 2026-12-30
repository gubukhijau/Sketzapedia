import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { DEFAULT_SITE_DATA } from '../data/seedData';
import { auth, googleProvider, INITIAL_ADMIN_EMAIL, testConnection } from '../firebase/config';
import { checkIsAdminRecord, fetchPublicCatalog } from '../firebase/services';
import { AdminUser, SiteDataBundle } from '../types';

interface SiteDataContextValue {
  data: SiteDataBundle;
  loadingCatalog: boolean;
  firestoreConnected: boolean;
  currentPath: string;
  navigate: (to: string) => void;
  refreshCatalog: () => Promise<void>;
  setDataLocal: (updater: (prev: SiteDataBundle) => SiteDataBundle) => void;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  adminRecord: AdminUser | null;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<SiteDataBundle>(DEFAULT_SITE_DATA);
  const [loadingCatalog, setLoadingCatalog] = useState(true);
  const [firestoreConnected, setFirestoreConnected] = useState(false);
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname || '/' : '/',
  );
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [adminRecord, setAdminRecord] = useState<AdminUser | null>(null);

  const isAdmin = Boolean(
    user &&
      user.emailVerified &&
      ((user.email || '').toLowerCase() === INITIAL_ADMIN_EMAIL.toLowerCase() || adminRecord !== null),
  );

  const refreshCatalog = useCallback(async () => {
    setLoadingCatalog(true);
    try {
      const remote = await fetchPublicCatalog();
      setData((prev) => ({
        ...prev,
        ...Object.fromEntries(Object.entries(remote).filter(([, v]) => v !== undefined)),
      }));
    } catch {
      // Keep default catalog intact if Firestore is empty or unreachable
    } finally {
      setLoadingCatalog(false);
    }
  }, []);

  useEffect(() => {
    testConnection().then((ok) => setFirestoreConnected(ok));
    refreshCatalog();
  }, [refreshCatalog]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u && u.emailVerified) {
        const rec = await checkIsAdminRecord(u.uid);
        setAdminRecord(rec);
      } else {
        setAdminRecord(null);
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    const handlePop = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  const navigate = useCallback((to: string) => {
    if (to.startsWith('http://') || to.startsWith('https://') || to.startsWith('mailto:')) {
      window.open(to, '_blank', 'noopener,noreferrer');
      return;
    }

    if (to.startsWith('/#')) {
      const anchorId = to.slice(2);
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', '/');
        setCurrentPath('/');
        setTimeout(() => {
          document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    const normalized = to.startsWith('/') ? to : `/${to}`;
    const [pathOnly] = normalized.split('#');
    if (window.location.pathname !== pathOnly) {
      window.history.pushState({}, '', normalized);
      setCurrentPath(pathOnly || '/');
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const setDataLocal = useCallback((updater: (prev: SiteDataBundle) => SiteDataBundle) => {
    setData(updater);
  }, []);

  const loginWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
  }, []);

  return (
    <SiteDataContext.Provider
      value={{
        data,
        loadingCatalog,
        firestoreConnected,
        currentPath,
        navigate,
        refreshCatalog,
        setDataLocal,
        user,
        authReady,
        isAdmin,
        adminRecord,
        loginWithGoogle,
        logout,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
};

export function useSiteData(): SiteDataContextValue {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error('useSiteData must be used within SiteDataProvider');
  return ctx;
}

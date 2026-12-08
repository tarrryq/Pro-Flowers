import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';

interface AuthContextValue {
  firebaseUser: User | null;
  authLoading: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<User | null>;
  signOutUser: () => Promise<void>;
  getIdToken: () => Promise<string | null>;
  authFetch: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

let firebaseAuthModulePromise: Promise<{
  authMod: typeof import('firebase/auth');
  firebaseLib: typeof import('../lib/firebase');
}> | null = null;

function loadFirebaseAuth() {
  if (!firebaseAuthModulePromise) {
    firebaseAuthModulePromise = Promise.all([
      import('firebase/auth'),
      import('../lib/firebase'),
    ]).then(([authMod, firebaseLib]) => ({ authMod, firebaseLib }));
  }
  return firebaseAuthModulePromise;
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;

    const timer = window.setTimeout(() => {
      void loadFirebaseAuth()
        .then(({ authMod, firebaseLib }) => {
          if (!active) return;
          unsubscribe = authMod.onAuthStateChanged(firebaseLib.auth, (user) => {
            if (!active) return;
            setFirebaseUser(user);
            setAuthLoading(false);
          });
        })
        .catch(() => {
          if (active) setAuthLoading(false);
        });
    }, 50);

    return () => {
      active = false;
      window.clearTimeout(timer);
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      const { authMod, firebaseLib } = await loadFirebaseAuth();
      const credential = await authMod.signInWithPopup(
        firebaseLib.auth,
        firebaseLib.googleAuthProvider
      );
      return credential.user;
    } catch (error: unknown) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code: unknown }).code)
          : '';
      if (
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request'
      ) {
        return null;
      }
      if (code === 'auth/popup-blocked') {
        setAuthError('Please allow popups in your browser to sign in with Google.');
        return null;
      }
      setAuthError('Unable to complete Google sign-in right now. Please try again.');
      return null;
    }
  }, []);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    const { authMod, firebaseLib } = await loadFirebaseAuth();
    await authMod.signOut(firebaseLib.auth);
  }, []);

  const getIdToken = useCallback(async () => {
    const { firebaseLib } = await loadFirebaseAuth();
    const currentUser = firebaseLib.auth.currentUser;
    if (!currentUser) return null;
    return currentUser.getIdToken();
  }, []);

  const authFetch = useCallback(
    async (input: RequestInfo | URL, init: RequestInit = {}) => {
      const token = await getIdToken();
      const headers = new Headers(init.headers);
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      if (!headers.has('Content-Type') && init.body) {
        headers.set('Content-Type', 'application/json');
      }
      return fetch(input, { ...init, headers });
    },
    [getIdToken]
  );

  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        authLoading,
        authError,
        clearAuthError,
        signInWithGoogle,
        signOutUser,
        getIdToken,
        authFetch,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}

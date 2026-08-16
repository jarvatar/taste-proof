import * as SecureStore from "expo-secure-store";
import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from "react";

const SESSION_KEY = "tasteproof.native.preview-session.v1";

export type AuthUser = {
  id: string;
  email: string;
  displayName: string;
};

type Session = {
  user: AuthUser;
  accessToken: string;
  issuedAt: string;
};

type Credentials = { email: string; password: string };
type SignUpDetails = Credentials & { displayName: string };
type AuthContextValue = {
  user: AuthUser | null;
  ready: boolean;
  isPreviewSession: boolean;
  signIn: (details: Credentials) => Promise<void>;
  signUp: (details: SignUpDetails) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function validateCredentials({ email, password }: Credentials) {
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) throw new Error("Enter a valid email address.");
  if (password.length < 8) throw new Error("Use at least 8 characters for this preview password.");
}

function createPreviewSession({ email, displayName }: { email: string; displayName?: string }): Session {
  const normalizedEmail = email.trim().toLowerCase();
  const localName = displayName?.trim() || normalizedEmail.split("@")[0] || "Tasteproof member";
  return {
    user: { id: `preview-${normalizedEmail.replace(/[^a-z0-9]/g, "-")}`, email: normalizedEmail, displayName: localName },
    accessToken: `preview-session-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    issuedAt: new Date().toISOString()
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function hydrate() {
      try {
        const raw = await SecureStore.getItemAsync(SESSION_KEY);
        if (raw) setSession(JSON.parse(raw) as Session);
      } finally {
        setReady(true);
      }
    }
    void hydrate();
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user: session?.user ?? null,
    ready,
    isPreviewSession: Boolean(session),
    async signIn(details) {
      validateCredentials(details);
      // Replace this boundary with a real identity-provider token exchange. Passwords are never persisted locally.
      const next = createPreviewSession({ email: details.email, displayName: "" });
      await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(next));
      setSession(next);
    },
    async signUp(details) {
      validateCredentials(details);
      if (!details.displayName.trim()) throw new Error("Add the name you want shown on your Taste Dossier.");
      // Replace this boundary with a server-side account creation request and verified session response.
      const next = createPreviewSession(details);
      await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(next));
      setSession(next);
    },
    async signOut() {
      await SecureStore.deleteItemAsync(SESSION_KEY);
      setSession(null);
    }
  }), [ready, session]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}

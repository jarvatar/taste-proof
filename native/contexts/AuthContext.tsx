import * as SecureStore from "expo-secure-store";
import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from "react";

const SESSION_KEY = "tasteproof.native.preview-session.v1";
const VISIBILITY_KEY_PREFIX = "tasteproof.native.profile-visibility.v1";

export type ProfileVisibility = "private" | "friends" | "public";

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
  profileVisibility: ProfileVisibility;
  signIn: (details: Credentials) => Promise<void>;
  signUp: (details: SignUpDetails) => Promise<void>;
  setProfileVisibility: (visibility: ProfileVisibility) => Promise<void>;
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

function visibilityKey(userId: string) { return `${VISIBILITY_KEY_PREFIX}.${userId}`; }
function isProfileVisibility(value: string | null): value is ProfileVisibility { return value === "private" || value === "friends" || value === "public"; }

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [profileVisibility, setProfileVisibilityState] = useState<ProfileVisibility>("private");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function hydrate() {
      try {
        const raw = await SecureStore.getItemAsync(SESSION_KEY);
        if (raw) {
          const next = JSON.parse(raw) as Session;
          const storedVisibility = await SecureStore.getItemAsync(visibilityKey(next.user.id));
          setSession(next);
          setProfileVisibilityState(isProfileVisibility(storedVisibility) ? storedVisibility : "private");
        }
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
    profileVisibility,
    async signIn(details) {
      validateCredentials(details);
      // Replace this boundary with a real identity-provider token exchange. Passwords are never persisted locally.
      const next = createPreviewSession({ email: details.email, displayName: "" });
      const storedVisibility = await SecureStore.getItemAsync(visibilityKey(next.user.id));
      await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(next));
      setSession(next);
      setProfileVisibilityState(isProfileVisibility(storedVisibility) ? storedVisibility : "private");
    },
    async signUp(details) {
      validateCredentials(details);
      if (!details.displayName.trim()) throw new Error("Add the name you want shown on your Taste Dossier.");
      // Replace this boundary with a server-side account creation request and verified session response.
      const next = createPreviewSession(details);
      await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(next));
      await SecureStore.setItemAsync(visibilityKey(next.user.id), "private");
      setSession(next);
      setProfileVisibilityState("private");
    },
    async setProfileVisibility(visibility) {
      if (!session) throw new Error("Sign in before changing profile visibility.");
      await SecureStore.setItemAsync(visibilityKey(session.user.id), visibility);
      setProfileVisibilityState(visibility);
    },
    async signOut() {
      await SecureStore.deleteItemAsync(SESSION_KEY);
      setSession(null);
      setProfileVisibilityState("private");
    }
  }), [profileVisibility, ready, session]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}

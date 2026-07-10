"use client";

import { createBrowserClient } from "@supabase/auth-helpers-nextjs";
import { createContext, useContext, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
const hasSupabaseCredentials = Boolean(supabaseUrl && supabaseAnonKey);

const supabase = hasSupabaseCredentials && typeof window !== "undefined"
  ? createBrowserClient(supabaseUrl, supabaseAnonKey)
  : null;

interface AuthContextType {
  supabase: typeof supabase;
  session: Session | null;
  isLoaded: boolean;
  isSignedIn: boolean;
  user: Session['user'] | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setIsLoaded(true);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setIsLoaded(true);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        setIsLoaded(true);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    if (!supabase) {
      if (email && password) {
        setSession({
          access_token: "preview-token",
          refresh_token: "preview-refresh",
          expires_in: 3600,
          token_type: "bearer",
          user: {
            id: "preview-user",
            email,
            app_metadata: {},
            user_metadata: {},
            aud: "authenticated",
            created_at: new Date().toISOString(),
          },
        } as Session);
        return;
      }
      throw new Error("Email and password are required.");
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };

  const signup = async (email: string, password: string, name?: string) => {
    if (!supabase) {
      if (email && password) {
        setSession({
          access_token: "preview-token",
          refresh_token: "preview-refresh",
          expires_in: 3600,
          token_type: "bearer",
          user: {
            id: `preview-user-${Date.now()}`,
            email,
            user_metadata: { full_name: name ?? "Preview User" },
            app_metadata: {},
            aud: "authenticated",
            created_at: new Date().toISOString(),
          },
        } as Session);
        return;
      }
      throw new Error("Email and password are required.");
    }

    const { error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
  };

  const logout = async () => {
    if (!supabase) {
      setSession(null);
      return;
    }
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{
      supabase,
      session,
      isLoaded,
      isSignedIn: !!session,
      user: session?.user ?? null,
      login,
      signup,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useSupabase() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useSupabase must be used within AuthProvider');
  return context.supabase;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

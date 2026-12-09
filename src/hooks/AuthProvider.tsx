import { createContext, useEffect, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export type AppRole = "admin" | "editor" | "client_viewer" | "super_admin" | "standard_user";
type AuthState = {
  session: Session | null;
  roles: AppRole[];
  loading: boolean;
};
export const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [roleState, setRoleState] = useState<{ key: string; roles: AppRole[] }>({ key: "", roles: [] });
  const token = session?.access_token;
  const userId = session?.user.id;
  const roleKey = userId && token ? `${userId}:${token}:${pathname}` : "";

  useEffect(() => {
    let active = true;
    let eventReceived = false;
    const { data } = supabase.auth.onAuthStateChange((_event, next) => {
      eventReceived = true;
      if (active) { setSession(next); setReady(true); }
    });
    supabase.auth.getSession().then(({ data }) => {
      if (active && !eventReceived) { setSession(data.session); setReady(true); }
    });
    return () => { active = false; data.subscription.unsubscribe(); };
  }, []);

  useEffect(() => {
    if (!userId || !roleKey) return;
    let active = true;
    supabase.from("user_roles").select("role").eq("user_id", userId).then(({ data, error }) => {
      if (active) setRoleState({ key: roleKey, roles: error ? [] : (data ?? []).map((row) => row.role) });
    });
    return () => { active = false; };
  }, [userId, roleKey]);

  const roles = roleState.key === roleKey && userId ? roleState.roles : [];
  const loading = !ready || Boolean(userId && roleState.key !== roleKey);
  return <AuthContext.Provider value={{ session, roles, loading }}>{children}</AuthContext.Provider>;
}
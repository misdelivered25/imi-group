import { useContext } from "react";
import { AuthContext, type AppRole } from "./AuthProvider";
export type { AppRole } from "./AuthProvider";

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("useAuth must be used within AuthProvider");
  const { session, roles, loading } = auth;
  const user = session?.user ?? null;

  const hasRole = (r: AppRole) => roles.includes(r);
  const isStaff = hasRole("admin") || hasRole("editor") || hasRole("super_admin");

  return { session, user, roles, loading, hasRole, isStaff, isAdmin: hasRole("admin") || hasRole("super_admin") };
}

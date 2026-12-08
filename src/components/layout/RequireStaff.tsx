import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export default function RequireStaff({ children }: { children: ReactNode }) {
  const auth = useAuth();
  if (auth.loading) return <section className="section container-tight" role="status">Checking staff access…</section>;
  if (!auth.user) return <Navigate to={`/auth?redirect=${encodeURIComponent(window.location.pathname)}`} replace />;
  if (!auth.isStaff) return <section className="section container-tight"><h1 className="font-display text-3xl">Staff access required</h1><p className="mt-3 text-muted-foreground">Your account does not have permission to manage media.</p></section>;
  return children;
}

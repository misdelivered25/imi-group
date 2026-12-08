import type { ReactNode } from "react";
import WorkspaceLayout from "./WorkspaceLayout";
import { useAuth } from "@/hooks/useAuth";

export default function StaffWorkspace({ title, subtitle, children, adminOnly = false }: { title: string; subtitle?: string; children: ReactNode; adminOnly?: boolean }) {
  const auth = useAuth();
  const allowed = auth.isStaff && (!adminOnly || auth.isAdmin);
  return (
    <WorkspaceLayout title={title} subtitle={subtitle}>
      {!auth.loading && !allowed ? (
        <section className="workspace-surface">
          <h2>Staff access required</h2>
          <p>Your account does not have permission to manage this area.</p>
        </section>
      ) : children}
    </WorkspaceLayout>
  );
}

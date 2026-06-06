import { DashboardShell } from '@/components/layout/dashboard-shell';

export default function OrgAdminLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell title="Organization Admin Panel">{children}</DashboardShell>;
}

import { DashboardShell } from '@/components/layout/dashboard-shell';

export default function BranchAdminLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell title="Branch Control Center">{children}</DashboardShell>;
}

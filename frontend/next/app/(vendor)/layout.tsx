import { DashboardShell } from '@/components/layout/dashboard-shell';

export default function VendorLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell title="Merchant Partner Portal">{children}</DashboardShell>;
}

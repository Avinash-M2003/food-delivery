'use client';

import { Card, DataGrid } from '@/shared';

export function RoleDashboard({ title, subtitle }: { title: string; subtitle: string }) {
  const headers = ['Record ID', 'Description', 'Module Status', 'Created At'];
  const rows = [
    ['rec_982', 'API Service Ping Test', 'Success', new Date().toLocaleDateString()],
    ['rec_981', 'Drizzle Migration Run', 'Active', new Date().toLocaleDateString()],
    ['rec_980', 'Inngest Event Dispatch', 'Completed', new Date().toLocaleDateString()],
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">{title}</h2>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card>
          <h3 className="text-sm font-semibold uppercase text-muted-foreground">Total Logged Audits</h3>
          <p className="mt-2 text-3xl font-bold text-foreground">12,481</p>
          <span className="text-xs font-medium text-primary">+12% from yesterday</span>
        </Card>
        <Card>
          <h3 className="text-sm font-semibold uppercase text-muted-foreground">System Latency</h3>
          <p className="mt-2 text-3xl font-bold text-foreground">42 ms</p>
          <span className="text-xs font-medium text-primary">Optimal range (p99)</span>
        </Card>
        <Card>
          <h3 className="text-sm font-semibold uppercase text-muted-foreground">Active Sessions</h3>
          <p className="mt-2 text-3xl font-bold text-foreground">842</p>
          <span className="text-xs font-medium text-muted-foreground">Across all device tokens</span>
        </Card>
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-bold text-foreground">Recent Audited Dispatches</h3>
        <DataGrid headers={headers} rows={rows} />
      </div>
    </div>
  );
}

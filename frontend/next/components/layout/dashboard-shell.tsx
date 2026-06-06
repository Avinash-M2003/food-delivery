import Link from 'next/link';
import { ThemeToggle } from '@/components/auth/theme-toggle';
import { env } from '@/src/env/client';

export function DashboardShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-page-background">
      <header className="flex items-center justify-between border-b border-border bg-card px-6 py-4">
        <h1 className="flex items-center gap-2 text-lg font-bold text-foreground">
          {env.NEXT_PUBLIC_APP_NAME}
          <span className="text-xs font-normal text-muted-foreground">|</span>
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{title}</span>
        </h1>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <ThemeToggle />
          <Link href="/login" className="rounded-lg bg-secondary px-3.5 py-1.5 text-xs font-semibold text-secondary-foreground transition hover:bg-secondary/80">
            Logout
          </Link>
        </div>
      </header>
      <div className="flex-1 p-6">{children}</div>
    </div>
  );
}

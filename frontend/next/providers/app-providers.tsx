'use client';

import { ThemeProvider } from '@/providers/theme-provider';
import { TRPCProvider } from '@/trpc/provider';
import { AuthProvider } from '@/contexts/AuthContext';
import { ErrorBoundary } from '@/components/error/error-boundary';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <TRPCProvider>
        <AuthProvider>
          <ErrorBoundary>{children}</ErrorBoundary>
        </AuthProvider>
      </TRPCProvider>
    </ThemeProvider>
  );
}

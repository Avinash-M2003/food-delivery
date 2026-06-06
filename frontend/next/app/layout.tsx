import type { Metadata } from 'next';
import './globals.css';
import { AppProviders } from '@/providers/app-providers';
import { env } from '@/src/env/client';

export const metadata: Metadata = {
  title: 'Food Delivery Platform',
  description: 'Enterprise Food Delivery Management Platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased">
        <AppProviders>{children}</AppProviders>
        <span className="sr-only">{env.NEXT_PUBLIC_APP_NAME}</span>
      </body>
    </html>
  );
}

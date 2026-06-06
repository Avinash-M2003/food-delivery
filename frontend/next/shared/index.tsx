'use client';

import React from 'react';
import { Button as UiButton } from '@/components/ui/button';
import { Card as UiCard, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export function Button({
  children,
  className = '',
  ...props
}: React.ComponentProps<typeof UiButton>) {
  return (
    <UiButton className={cn(className)} {...props}>
      {children}
    </UiButton>
  );
}

export function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <UiCard className={cn('transition-shadow hover:shadow-md', className)}>
      <CardContent className="p-6">{children}</CardContent>
    </UiCard>
  );
}

export function Dialog({
  isOpen,
  onClose,
  title,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground" aria-label="Close dialog">
            &times;
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function DataGrid({ headers, rows }: { headers: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border shadow-sm">
      <table className="min-w-full divide-y divide-border">
        <thead className="bg-muted">
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border bg-card">
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="transition-colors hover:bg-muted/50">
              {row.map((cell, colIndex) => (
                <td key={colIndex} className="whitespace-nowrap px-6 py-4 text-sm font-medium text-foreground">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

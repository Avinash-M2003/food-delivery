'use client';

import { cn } from '@/lib/utils';

function scorePassword(password: string) {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  return score;
}

export function PasswordStrength({ password }: { password: string }) {
  const score = scorePassword(password);
  const labels = ['Weak', 'Fair', 'Good', 'Strong'];
  const label = labels[Math.max(0, score - 1)] ?? 'Weak';

  return (
    <div className="space-y-1" aria-live="polite">
      <div className="flex gap-1">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className={cn('h-1 flex-1 rounded-full bg-muted', i < score && 'bg-primary')}
          />
        ))}
      </div>
      <p className="text-xs text-muted-foreground">Strength: {password ? label : '—'}</p>
    </div>
  );
}

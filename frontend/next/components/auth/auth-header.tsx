import Link from 'next/link';
import { env } from '@/src/env/client';

export function AuthHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-6 space-y-2 text-center">
      <Link href="/login" className="text-lg font-semibold text-foreground">
        {env.NEXT_PUBLIC_APP_NAME}
      </Link>
      <h1 className="text-2xl font-bold tracking-tight text-foreground">{title}</h1>
      {description && <p className="text-sm text-muted-foreground">{description}</p>}
    </div>
  );
}

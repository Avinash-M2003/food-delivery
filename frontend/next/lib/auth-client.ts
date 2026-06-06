import { createAuthClient } from 'better-auth/react';
import { env } from '@/src/env/client';

export const authClient: ReturnType<typeof createAuthClient> = createAuthClient({
  baseURL: env.NEXT_PUBLIC_API_URL,
});

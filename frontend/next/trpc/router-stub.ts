import { initTRPC } from '@trpc/server';
import { z } from 'zod';

/**
 * Mirrors backend auth routes for end-to-end typed React hooks.
 * Runtime calls still hit the real API via httpBatchLink.
 */
const t = initTRPC.create();

const authRouter = t.router({
  requestOtp: t.procedure
    .input(
      z.object({
        target: z.string(),
        type: z.enum(['EMAIL', 'SMS']),
      }),
    )
    .mutation(async () => ({ success: true as const, code: '' })),
  verifyOtp: t.procedure
    .input(
      z.object({
        target: z.string(),
        code: z.string(),
        type: z.enum(['email', 'sms']),
      }),
    )
    .mutation(async () => ({ success: true as const })),
});

export const appRouterStub = t.router({
  auth: authRouter,
});

export type AppRouter = typeof appRouterStub;

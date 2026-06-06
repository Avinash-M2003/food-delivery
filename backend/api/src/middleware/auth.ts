import { initTRPC, TRPCError } from '@trpc/server';
import { type TRPCContext } from '../context/index.js';

const t = initTRPC.context<TRPCContext>().create();

export const authMiddleware = t.middleware(async ({ next, ctx }) => {
  if (!ctx.session || !ctx.user) {
    throw new TRPCError({
      code: 'UNAUTHORIZED',
      message: 'Authentication session is invalid or expired.',
    });
  }

  return next({
    ctx: {
      ...ctx,
      user: ctx.user,
      session: ctx.session,
    },
  });
});

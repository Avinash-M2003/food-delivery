import { initTRPC } from '@trpc/server';
import { type TRPCContext } from '../context/index.js';
import { logger } from '@repo/utils';

const t = initTRPC.context<TRPCContext>().create();

export const timingMiddleware = t.middleware(async ({ next, path, ctx }) => {
  const start = performance.now();
  const result = await next();
  const duration = performance.now() - start;

  logger.info(
    {
      path,
      requestId: ctx.metadata.requestId,
      durationMs: Number(duration.toFixed(2)),
    },
    'tRPC Route Performance Metric',
  );

  return result;
});

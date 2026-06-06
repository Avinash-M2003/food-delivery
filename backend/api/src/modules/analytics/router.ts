import { router, publicProcedure, protectedProcedure } from '../../procedures/index.js';
import { AnalyticsService } from './service.js';
import { createAnalyticsSchema } from './schema.js';
import { z } from 'zod';

const service = new AnalyticsService();

export const analyticsRouter = router({
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      return service.getById(input.id);
    }),

  create: protectedProcedure
    .input(createAnalyticsSchema)
    .mutation(async ({ input }) => {
      return service.create(input);
    }),
});

export type AnalyticsRouter = typeof analyticsRouter;

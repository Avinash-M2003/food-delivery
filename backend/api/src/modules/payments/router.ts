import { router, publicProcedure, protectedProcedure } from '../../procedures/index.js';
import { PaymentsService } from './service.js';
import { createPaymentsSchema } from './schema.js';
import { z } from 'zod';

const service = new PaymentsService();

export const paymentsRouter = router({
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      return service.getById(input.id);
    }),

  create: protectedProcedure
    .input(createPaymentsSchema)
    .mutation(async ({ input }) => {
      return service.create(input);
    }),
});

export type PaymentsRouter = typeof paymentsRouter;

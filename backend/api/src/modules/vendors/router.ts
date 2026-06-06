import { router, publicProcedure, protectedProcedure } from '../../procedures/index.js';
import { VendorsService } from './service.js';
import { createVendorsSchema } from './schema.js';
import { z } from 'zod';

const service = new VendorsService();

export const vendorsRouter = router({
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      return service.getById(input.id);
    }),

  create: protectedProcedure
    .input(createVendorsSchema)
    .mutation(async ({ input }) => {
      return service.create(input);
    }),
});

export type VendorsRouter = typeof vendorsRouter;

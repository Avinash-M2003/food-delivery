import { router, publicProcedure, protectedProcedure } from '../../procedures/index.js';
import { DeliveryService } from './service.js';
import { createDeliverySchema } from './schema.js';
import { z } from 'zod';

const service = new DeliveryService();

export const deliveryRouter = router({
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      return service.getById(input.id);
    }),

  create: protectedProcedure
    .input(createDeliverySchema)
    .mutation(async ({ input }) => {
      return service.create(input);
    }),
});

export type DeliveryRouter = typeof deliveryRouter;

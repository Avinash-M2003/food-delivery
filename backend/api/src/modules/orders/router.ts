import { router, publicProcedure, protectedProcedure } from '../../procedures/index.js';
import { OrdersService } from './service.js';
import { createOrdersSchema } from './schema.js';
import { z } from 'zod';

const service = new OrdersService();

export const ordersRouter = router({
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      return service.getById(input.id);
    }),

  create: protectedProcedure
    .input(createOrdersSchema)
    .mutation(async ({ input }) => {
      return service.create(input);
    }),
});

export type OrdersRouter = typeof ordersRouter;

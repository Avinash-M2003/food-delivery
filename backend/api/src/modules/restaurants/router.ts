import { router, publicProcedure, protectedProcedure } from '../../procedures/index.js';
import { RestaurantService } from './service.js';
import { createRestaurantSchema, getRestaurantByIdSchema } from './schema.js';
import { z } from 'zod';

const service = new RestaurantService();

export const restaurantsRouter = router({
  getById: publicProcedure
    .input(getRestaurantByIdSchema)
    .query(async ({ input }) => {
      return service.getRestaurantById(input.id);
    }),

  getByBranch: publicProcedure
    .input(z.object({ branchId: z.string() }))
    .query(async ({ input }) => {
      return service.getRestaurantsByBranch(input.branchId);
    }),

  create: protectedProcedure
    .input(createRestaurantSchema)
    .mutation(async ({ input }) => {
      return service.createRestaurant(input);
    }),
});

export type RestaurantsRouter = typeof restaurantsRouter;

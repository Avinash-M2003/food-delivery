import { router, publicProcedure, protectedProcedure } from '../../procedures/index.js';
import { MenuService } from './service.js';
import { createMenuSchema } from './schema.js';
import { z } from 'zod';

const service = new MenuService();

export const menuRouter = router({
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      return service.getById(input.id);
    }),

  create: protectedProcedure
    .input(createMenuSchema)
    .mutation(async ({ input }) => {
      return service.create(input);
    }),
});

export type MenuRouter = typeof menuRouter;

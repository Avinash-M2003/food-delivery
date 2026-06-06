import { router, publicProcedure, protectedProcedure } from '../../procedures/index.js';
import { NotificationsService } from './service.js';
import { createNotificationsSchema } from './schema.js';
import { z } from 'zod';

const service = new NotificationsService();

export const notificationsRouter = router({
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      return service.getById(input.id);
    }),

  create: protectedProcedure
    .input(createNotificationsSchema)
    .mutation(async ({ input }) => {
      return service.create(input);
    }),
});

export type NotificationsRouter = typeof notificationsRouter;

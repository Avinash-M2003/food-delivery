import { router, publicProcedure, protectedProcedure } from '../../procedures/index.js';
import { OrganizationService } from './service.js';
import { createOrganizationSchema } from './schema.js';
import { z } from 'zod';

const service = new OrganizationService();

export const organizationsRouter = router({
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      return service.getOrganizationById(input.id);
    }),

  create: protectedProcedure
    .input(createOrganizationSchema)
    .mutation(async ({ input }) => {
      return service.createOrganization(input);
    }),
});

export type OrganizationsRouter = typeof organizationsRouter;

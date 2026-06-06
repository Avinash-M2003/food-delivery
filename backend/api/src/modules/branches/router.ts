import { router, publicProcedure, protectedProcedure } from '../../procedures/index.js';
import { BranchService } from './service.js';
import { createBranchSchema } from './schema.js';
import { z } from 'zod';

const service = new BranchService();

export const branchesRouter = router({
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      return service.getBranchById(input.id);
    }),

  create: protectedProcedure
    .input(createBranchSchema)
    .mutation(async ({ input }) => {
      return service.createBranch(input);
    }),
});

export type BranchesRouter = typeof branchesRouter;

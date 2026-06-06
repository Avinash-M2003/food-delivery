import { router, publicProcedure, protectedProcedure } from '../../procedures/index.js';
import { UserService } from './service.js';
import { createUserSchema, getUserByIdSchema } from './schema.js';

const service = new UserService();

export const usersRouter = router({
  getById: protectedProcedure
    .input(getUserByIdSchema)
    .query(async ({ input }) => {
      const user = await service.getUserById(input.id);
      const { passwordHash: _, ...safeUser } = user;
      return safeUser;
    }),

  create: publicProcedure
    .input(createUserSchema)
    .mutation(async ({ input }) => {
      const user = await service.createUser(input);
      const { passwordHash: _, ...safeUser } = user;
      return safeUser;
    }),
});
export type UsersRouter = typeof usersRouter;

import { initTRPC, TRPCError } from '@trpc/server';
import { type TRPCContext } from '../context/index.js';
import { timingMiddleware } from '../middleware/timing.js';
import { authMiddleware } from '../middleware/auth.js';
import { type UserRole } from '@repo/types';

const t = initTRPC.context<TRPCContext>().create();

export const router = t.router;
export const middleware = t.middleware;

// Public Procedure includes timing middleware
export const publicProcedure = t.procedure.use(timingMiddleware);

// Protected Procedure includes timing and authentication verification
export const protectedProcedure = publicProcedure.use(authMiddleware);

// Role-based procedure checks user roles against authorized role sets
export const roleProcedure = (allowedRoles: UserRole[]) =>
  protectedProcedure.use(async ({ next, ctx }) => {
    const userRole = ctx.user.role as UserRole;
    if (!allowedRoles.includes(userRole)) {
      throw new TRPCError({
        code: 'FORBIDDEN',
        message: `Access denied. Role ${userRole} is not authorized for this operation.`,
      });
    }
    return next();
  });

import { router, publicProcedure } from '../../procedures/index.js';
import { AuthService } from './service.js';
import { verifyOtpSchema } from './schema.js';
import { z } from 'zod';

const service = new AuthService();

export const authRouter = router({
  requestOtp: publicProcedure
    .input(
      z.object({
        target: z.string(),
        type: z.enum(['EMAIL', 'SMS']),
      }),
    )
    .mutation(async ({ input }) => {
      const code = await service.requestOtp(input.target, input.type);
      return { success: true, code };
    }),

  verifyOtp: publicProcedure
    .input(verifyOtpSchema)
    .mutation(async ({ input }) => {
      const success = await service.verifyOtp(input);
      return { success };
    }),
});

export type AuthRouter = typeof authRouter;

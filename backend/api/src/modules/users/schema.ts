import { z } from 'zod';

export const createUserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10).optional(),
  role: z.enum(['ORG_ADMIN', 'BRANCH_ADMIN', 'USER', 'VENDOR', 'DELIVERY_PARTNER']).default('USER'),
  password: z.string().min(6).optional(),
});

export const getUserByIdSchema = z.object({
  id: z.string(),
});

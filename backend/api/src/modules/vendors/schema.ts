import { z } from 'zod';

export const createVendorsSchema = z.object({
  status: z.string().default('PENDING'),
  metadata: z.record(z.any()).optional(),
});

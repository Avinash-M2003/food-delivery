import { z } from 'zod';

export const createDeliverySchema = z.object({
  status: z.string().default('PENDING'),
  metadata: z.record(z.any()).optional(),
});

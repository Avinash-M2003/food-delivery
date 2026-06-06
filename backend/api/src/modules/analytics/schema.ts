import { z } from 'zod';

export const createAnalyticsSchema = z.object({
  status: z.string().default('PENDING'),
  metadata: z.record(z.any()).optional(),
});

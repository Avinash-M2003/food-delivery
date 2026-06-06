import { z } from 'zod';

export const createBranchSchema = z.object({
  organizationId: z.string(),
  name: z.string().min(2),
  address: z.string(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});

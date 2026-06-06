import { z } from 'zod';

export const createRestaurantSchema = z.object({
  branchId: z.string(),
  name: z.string().min(2),
  cuisineType: z.string(),
  address: z.string(),
});

export const getRestaurantByIdSchema = z.object({
  id: z.string(),
});

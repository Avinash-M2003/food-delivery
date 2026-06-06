import { RestaurantRepository } from './repository.js';
import { type createRestaurantSchema } from './schema.js';
import { type z } from 'zod';
import { AppError } from '@repo/utils';
import { type Restaurant } from '@repo/database/types';

export class RestaurantService {
  private repo = new RestaurantRepository();

  async getRestaurantById(id: string): Promise<Restaurant> {
    const item = await this.repo.findById(id);
    if (!item) {
      throw AppError.notFound(`Restaurant with ID ${id} not found.`);
    }
    return item;
  }

  async getRestaurantsByBranch(branchId: string): Promise<Restaurant[]> {
    return this.repo.findByBranch(branchId);
  }

  async createRestaurant(input: z.infer<typeof createRestaurantSchema>): Promise<Restaurant> {
    return this.repo.create({
      id: `rest_${Math.random().toString(36).substring(2, 11)}`,
      branchId: input.branchId,
      name: input.name,
      cuisineType: input.cuisineType,
      address: input.address,
      rating: 0.0,
      status: 'CLOSED',
    });
  }
}

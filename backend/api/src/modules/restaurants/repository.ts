import { db } from '@repo/database';
import { restaurants } from '@repo/database/schema';
import { eq } from 'drizzle-orm';
import { type Restaurant, type NewRestaurant } from '@repo/database/types';

export class RestaurantRepository {
  async findById(id: string): Promise<Restaurant | null> {
    const results = await db.select().from(restaurants).where(eq(restaurants.id, id));
    return results[0] ?? null;
  }

  async findByBranch(branchId: string): Promise<Restaurant[]> {
    return db.select().from(restaurants).where(eq(restaurants.branchId, branchId));
  }

  async create(data: NewRestaurant): Promise<Restaurant> {
    const results = await db.insert(restaurants).values(data).returning();
    const rest = results[0];
    if (!rest) {
      throw new Error('Database write failure: Restaurant record was not returned.');
    }
    return rest;
  }
}

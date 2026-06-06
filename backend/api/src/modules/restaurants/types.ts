import { type Restaurant } from '@repo/database/types';

export type RestaurantResponse = Restaurant;
export type RestaurantCreateInput = Omit<Restaurant, 'id' | 'createdAt' | 'updatedAt' | 'rating' | 'status'>;

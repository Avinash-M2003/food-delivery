import { OrdersRepository } from './repository.js';
import { type createOrdersSchema } from './schema.js';
import { type z } from 'zod';
import { AppError } from '@repo/utils';

export class OrdersService {
  private repo = new OrdersRepository();

  async getById(id: string) {
    const item = await this.repo.findById(id);
    if (!item) {
      throw AppError.notFound('Orders with ID ' + id + ' not found.');
    }
    return item;
  }

  async create(input: z.infer<typeof createOrdersSchema>) {
    return this.repo.create(input);
  }
}

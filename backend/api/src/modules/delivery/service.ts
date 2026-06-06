import { DeliveryRepository } from './repository.js';
import { type createDeliverySchema } from './schema.js';
import { type z } from 'zod';
import { AppError } from '@repo/utils';

export class DeliveryService {
  private repo = new DeliveryRepository();

  async getById(id: string) {
    const item = await this.repo.findById(id);
    if (!item) {
      throw AppError.notFound('Delivery with ID ' + id + ' not found.');
    }
    return item;
  }

  async create(input: z.infer<typeof createDeliverySchema>) {
    return this.repo.create(input);
  }
}

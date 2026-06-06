import { VendorsRepository } from './repository.js';
import { type createVendorsSchema } from './schema.js';
import { type z } from 'zod';
import { AppError } from '@repo/utils';

export class VendorsService {
  private repo = new VendorsRepository();

  async getById(id: string) {
    const item = await this.repo.findById(id);
    if (!item) {
      throw AppError.notFound('Vendors with ID ' + id + ' not found.');
    }
    return item;
  }

  async create(input: z.infer<typeof createVendorsSchema>) {
    return this.repo.create(input);
  }
}

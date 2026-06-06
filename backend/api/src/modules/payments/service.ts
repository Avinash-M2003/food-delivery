import { PaymentsRepository } from './repository.js';
import { type createPaymentsSchema } from './schema.js';
import { type z } from 'zod';
import { AppError } from '@repo/utils';

export class PaymentsService {
  private repo = new PaymentsRepository();

  async getById(id: string) {
    const item = await this.repo.findById(id);
    if (!item) {
      throw AppError.notFound('Payments with ID ' + id + ' not found.');
    }
    return item;
  }

  async create(input: z.infer<typeof createPaymentsSchema>) {
    return this.repo.create(input);
  }
}

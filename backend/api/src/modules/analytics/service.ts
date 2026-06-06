import { AnalyticsRepository } from './repository.js';
import { type createAnalyticsSchema } from './schema.js';
import { type z } from 'zod';
import { AppError } from '@repo/utils';

export class AnalyticsService {
  private repo = new AnalyticsRepository();

  async getById(id: string) {
    const item = await this.repo.findById(id);
    if (!item) {
      throw AppError.notFound('Analytics with ID ' + id + ' not found.');
    }
    return item;
  }

  async create(input: z.infer<typeof createAnalyticsSchema>) {
    return this.repo.create(input);
  }
}

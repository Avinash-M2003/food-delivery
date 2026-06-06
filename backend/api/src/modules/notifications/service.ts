import { NotificationsRepository } from './repository.js';
import { type createNotificationsSchema } from './schema.js';
import { type z } from 'zod';
import { AppError } from '@repo/utils';

export class NotificationsService {
  private repo = new NotificationsRepository();

  async getById(id: string) {
    const item = await this.repo.findById(id);
    if (!item) {
      throw AppError.notFound('Notifications with ID ' + id + ' not found.');
    }
    return item;
  }

  async create(input: z.infer<typeof createNotificationsSchema>) {
    return this.repo.create(input);
  }
}

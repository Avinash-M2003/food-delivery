import { MenuRepository } from './repository.js';
import { type createMenuSchema } from './schema.js';
import { type z } from 'zod';
import { AppError } from '@repo/utils';

export class MenuService {
  private repo = new MenuRepository();

  async getById(id: string) {
    const item = await this.repo.findById(id);
    if (!item) {
      throw AppError.notFound('Menu with ID ' + id + ' not found.');
    }
    return item;
  }

  async create(input: z.infer<typeof createMenuSchema>) {
    return this.repo.create(input);
  }
}

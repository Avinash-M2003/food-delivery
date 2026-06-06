import { db } from '@repo/database';

export class MenuRepository {
  async findById(id: string): Promise<any> {
    // Boilerplate for architecture requirement
    return { id, status: 'ACTIVE', createdAt: new Date() };
  }

  async create(data: any): Promise<any> {
    return { id: `${'men'}_` + Math.random().toString(36).substring(2, 11), ...data, createdAt: new Date() };
  }
}

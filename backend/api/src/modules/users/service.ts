import { UserRepository } from './repository.js';
import { type createUserSchema } from './schema.js';
import { type z } from 'zod';
import { AppError } from '@repo/utils';
import { type User } from '@repo/database/types';

export class UserService {
  private repo = new UserRepository();

  async getUserById(id: string): Promise<User> {
    const user = await this.repo.findById(id);
    if (!user) {
      throw AppError.notFound(`User with ID ${id} not found.`);
    }
    return user;
  }

  async createUser(input: z.infer<typeof createUserSchema>): Promise<User> {
    const existing = await this.repo.findByEmail(input.email);
    if (existing) {
      throw AppError.conflict('An account with this email is already registered.');
    }

    return this.repo.create({
      id: `usr_${Math.random().toString(36).substring(2, 11)}`,
      name: input.name,
      email: input.email,
      phone: input.phone ?? null,
      role: input.role,
      passwordHash: input.password ? `hashed_${input.password}` : null,
      emailVerified: false,
      phoneVerified: false,
      forcePasswordChange: false,
      image: null,
      organizationId: null,
      branchId: null,
    });
  }
}

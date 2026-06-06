import { db } from '@repo/database';
import { users } from '@repo/database/schema';
import { eq } from 'drizzle-orm';
import { type User, type NewUser } from '@repo/database/types';

export class UserRepository {
  async findById(id: string): Promise<User | null> {
    const results = await db.select().from(users).where(eq(users.id, id));
    return results[0] ?? null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const results = await db.select().from(users).where(eq(users.email, email));
    return results[0] ?? null;
  }

  async create(data: NewUser): Promise<User> {
    const results = await db.insert(users).values(data).returning();
    const user = results[0];
    if (!user) {
      throw new Error('Database write failure: User record was not returned.');
    }
    return user;
  }
}

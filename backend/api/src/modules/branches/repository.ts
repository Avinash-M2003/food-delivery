import { db } from '@repo/database';
import { branches } from '@repo/database/schema';
import { eq } from 'drizzle-orm';
import { type Branch, type NewBranch } from '@repo/database/types';

export class BranchRepository {
  async findById(id: string): Promise<Branch | null> {
    const results = await db.select().from(branches).where(eq(branches.id, id));
    return results[0] ?? null;
  }

  async create(data: NewBranch): Promise<Branch> {
    const results = await db.insert(branches).values(data).returning();
    const branch = results[0];
    if (!branch) {
      throw new Error('Database write failure: Branch record was not returned.');
    }
    return branch;
  }
}

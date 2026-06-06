import { db } from '@repo/database';
import { organizations } from '@repo/database/schema';
import { eq } from 'drizzle-orm';
import { type Organization, type NewOrganization } from '@repo/database/types';

export class OrganizationRepository {
  async findById(id: string): Promise<Organization | null> {
    const results = await db.select().from(organizations).where(eq(organizations.id, id));
    return results[0] ?? null;
  }

  async create(data: NewOrganization): Promise<Organization> {
    const results = await db.insert(organizations).values(data).returning();
    const org = results[0];
    if (!org) {
      throw new Error('Database write failure: Organization record was not returned.');
    }
    return org;
  }
}

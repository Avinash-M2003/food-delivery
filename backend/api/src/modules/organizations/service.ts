import { OrganizationRepository } from './repository.js';
import { type createOrganizationSchema } from './schema.js';
import { type z } from 'zod';
import { AppError } from '@repo/utils';
import { type Organization } from '@repo/database/types';

export class OrganizationService {
  private repo = new OrganizationRepository();

  async getOrganizationById(id: string): Promise<Organization> {
    const org = await this.repo.findById(id);
    if (!org) {
      throw AppError.notFound(`Organization with ID ${id} not found.`);
    }
    return org;
  }

  async createOrganization(input: z.infer<typeof createOrganizationSchema>): Promise<Organization> {
    return this.repo.create({
      id: `org_${Math.random().toString(36).substring(2, 11)}`,
      name: input.name,
      slug: input.slug,
      logoUrl: input.logoUrl ?? null,
      status: 'ACTIVE',
    });
  }
}

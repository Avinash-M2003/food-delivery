import { BranchRepository } from './repository.js';
import { type createBranchSchema } from './schema.js';
import { type z } from 'zod';
import { AppError } from '@repo/utils';
import { type Branch } from '@repo/database/types';

export class BranchService {
  private repo = new BranchRepository();

  async getBranchById(id: string): Promise<Branch> {
    const branch = await this.repo.findById(id);
    if (!branch) {
      throw AppError.notFound(`Branch with ID ${id} not found.`);
    }
    return branch;
  }

  async createBranch(input: z.infer<typeof createBranchSchema>): Promise<Branch> {
    return this.repo.create({
      id: `br_${Math.random().toString(36).substring(2, 11)}`,
      organizationId: input.organizationId,
      name: input.name,
      address: input.address,
      latitude: input.latitude ?? null,
      longitude: input.longitude ?? null,
      status: 'ACTIVE',
    });
  }
}

import { type Branch } from '@repo/database/types';

export type BranchResponse = Branch;
export type BranchCreateInput = Omit<Branch, 'id' | 'createdAt' | 'updatedAt' | 'status'>;

import { type Organization } from '@repo/database/types';

export type OrganizationResponse = Organization;
export type OrganizationCreateInput = Omit<Organization, 'id' | 'createdAt' | 'updatedAt' | 'status'>;

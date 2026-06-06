export type UserRole = 'ORG_ADMIN' | 'BRANCH_ADMIN' | 'USER' | 'VENDOR' | 'DELIVERY_PARTNER';

export interface RequestMetadata {
  ipAddress?: string;
  userAgent?: string;
  requestId: string;
}

export interface UserSession {
  id: string;
  userId: string;
  token: string;
  expiresAt: Date;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PlatformUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  organizationId?: string;
  branchId?: string;
  createdAt: Date;
  updatedAt: Date;
}

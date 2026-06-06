import { type User } from '@repo/database/types';

export type UserResponse = Omit<User, 'passwordHash'>;
export type UserCreateInput = Omit<User, 'id' | 'createdAt' | 'updatedAt'>;

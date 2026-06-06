import { relations } from 'drizzle-orm';
import { users, sessions, accounts } from '../schema/auth.js';
import { organizations, branches, vendors, restaurants, customers, deliveryPartners } from '../schema/platform.js';
import { roles, permissions, rolePermissions } from '../schema/rbac.js';

export const userRelations = relations(users, ({ one, many }) => ({
  sessions: many(sessions),
  accounts: many(accounts),
  vendorProfile: one(vendors, {
    fields: [users.id],
    references: [vendors.userId],
  }),
  customerProfile: one(customers, {
    fields: [users.id],
    references: [customers.userId],
  }),
  deliveryProfile: one(deliveryPartners, {
    fields: [users.id],
    references: [deliveryPartners.userId],
  }),
}));

export const organizationRelations = relations(organizations, ({ many }) => ({
  branches: many(branches),
  vendors: many(vendors),
}));

export const branchRelations = relations(branches, ({ one, many }) => ({
  organization: one(organizations, {
    fields: [branches.organizationId],
    references: [organizations.id],
  }),
  restaurants: many(restaurants),
}));

export const restaurantRelations = relations(restaurants, ({ one }) => ({
  branch: one(branches, {
    fields: [restaurants.branchId],
    references: [branches.id],
  }),
}));

export const roleRelations = relations(roles, ({ many }) => ({
  permissions: many(rolePermissions),
}));

export const permissionRelations = relations(permissions, ({ many }) => ({
  roles: many(rolePermissions),
}));

export const rolePermissionRelations = relations(rolePermissions, ({ one }) => ({
  role: one(roles, {
    fields: [rolePermissions.roleId],
    references: [roles.id],
  }),
  permission: one(permissions, {
    fields: [rolePermissions.permissionId],
    references: [permissions.id],
  }),
}));

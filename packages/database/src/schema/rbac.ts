import { pgTable, text, timestamp, unique } from 'drizzle-orm/pg-core';

export const roles = pgTable('role', {
  id: text('id').primaryKey(),
  name: text('name').notNull().unique(), // e.g., ORG_ADMIN, BRANCH_ADMIN, USER, VENDOR, DELIVERY_PARTNER
  description: text('description'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const permissions = pgTable('permission', {
  id: text('id').primaryKey(),
  action: text('action').notNull(), // e.g., create, read, update, delete
  resource: text('resource').notNull(), // e.g., menu, orders, organization
  createdAt: timestamp('created_at').notNull().defaultNow(),
}, (t) => ({
  uniqActionResource: unique().on(t.action, t.resource),
}));

export const rolePermissions = pgTable('role_permission', {
  id: text('id').primaryKey(),
  roleId: text('role_id').notNull().references(() => roles.id, { onDelete: 'cascade' }),
  permissionId: text('permission_id').notNull().references(() => permissions.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
}, (t) => ({
  uniqRolePermission: unique().on(t.roleId, t.permissionId),
}));

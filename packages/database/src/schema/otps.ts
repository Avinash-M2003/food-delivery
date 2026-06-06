import { pgTable, text, timestamp, boolean } from 'drizzle-orm/pg-core';

export const otps = pgTable('otp', {
  id: text('id').primaryKey(),
  type: text('type').notNull(), // EMAIL, SMS
  target: text('target').notNull(), // Email address or Phone number
  code: text('code').notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  verified: boolean('verified').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: '../../packages/database/src/schema/*',
  out: '../../packages/database/drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "postgresql://postgres:root@localhost:5432/food_delivery",
  },
});

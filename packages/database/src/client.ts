import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as schema from './schema/index.js';
import { envServer } from '@repo/utils';

// Setup pool config with envServer validation
export const pool = new pg.Pool({
  connectionString: envServer.DATABASE_URL,
});

export const db = drizzle(pool, { schema });
export type Database = typeof db;

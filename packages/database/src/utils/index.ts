import { sql } from 'drizzle-orm';
import { db } from '../client.js';

export async function databaseHealthCheck() {
  try {
    await db.execute(sql`SELECT 1`);
    return { status: 'healthy', database: 'connected' };
  } catch (error) {
    return { status: 'unhealthy', error: error instanceof Error ? error.message : String(error) };
  }
}

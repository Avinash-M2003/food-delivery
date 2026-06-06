import { db, pool } from '@repo/database';
import { logger } from '@repo/utils';
import { migrate } from "drizzle-orm/node-postgres/migrator";

async function runMigrations() {
  logger.info('🚀 Running database migrations...');
  try {
    await migrate(db, { migrationsFolder: '../../packages/database/drizzle' });
    logger.info('✅ Database migrations completed successfully!');
  } catch (error) {
    logger.error({msg: '❌ Database migration failed:', error});
    process.exit(1);
  } finally {
    await pool.end();
  }
}

runMigrations();

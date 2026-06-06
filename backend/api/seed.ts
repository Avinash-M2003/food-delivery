import { db, pool } from '@repo/database';
import { roles } from '@repo/database/schema';
import { logger } from '@repo/utils';

async function seed() {
  logger.info('🌱 Seeding database...');
  try {
    // Seed system roles
    const defaultRoles = [
      { id: 'role_org_admin', name: 'ORG_ADMIN', description: 'Organization Admin' },
      { id: 'role_branch_admin', name: 'BRANCH_ADMIN', description: 'Branch Admin' },
      { id: 'role_user', name: 'USER', description: 'Standard Customer' },
      { id: 'role_vendor', name: 'VENDOR', description: 'Restaurant Vendor Owner' },
      { id: 'role_delivery_partner', name: 'DELIVERY_PARTNER', description: 'Delivery Logistics Executive' },
    ];

    for (const role of defaultRoles) {
      await db.insert(roles).values(role).onConflictDoNothing();
    }

    logger.info('✅ Database seeded successfully!');
  } catch (error) {
    logger.error('❌ Database seeding failed:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

seed();

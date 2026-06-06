import { db } from '@repo/database';
import { otps, users } from '@repo/database/schema';
import { eq, and } from 'drizzle-orm';
import { type User } from '@repo/database/types';

export class AuthRepository {
  async findOtp(target: string, code: string): Promise<typeof otps.$inferSelect | null> {
    const results = await db
      .select()
      .from(otps)
      .where(and(eq(otps.target, target), eq(otps.code, code)));
    return results[0] ?? null;
  }

  async createOtp(data: typeof otps.$inferInsert): Promise<typeof otps.$inferSelect> {
    const results = await db.insert(otps).values(data).returning();
    const otp = results[0];
    if (!otp) {
      throw new Error('Database write failure: OTP record was not returned.');
    }
    return otp;
  }

  async markOtpVerified(id: string): Promise<void> {
    await db.update(otps).set({ verified: true }).where(eq(otps.id, id));
  }

  async findUserByEmail(email: string): Promise<User | null> {
    const results = await db.select().from(users).where(eq(users.email, email));
    return results[0] ?? null;
  }
}

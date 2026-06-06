import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from '@repo/database';
import { envServer } from '@repo/utils';

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
  }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  secret: envServer.BETTER_AUTH_SECRET,
  trustedOrigins: [envServer.BETTER_AUTH_URL, process.env.APP_URL ?? 'http://localhost:3000'],
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
});

export type Auth = typeof auth;
export { type Session, type User } from 'better-auth';

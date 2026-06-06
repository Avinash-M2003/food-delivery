import { z } from 'zod';

const serverEnvSchema = z.object({
  DATABASE_URL: z.string().url().default('postgresql://postgres:root@localhost:5432/food_delivery'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().transform((val) => parseInt(val, 10)).default('4000'),
  HOST: z.string().default('0.0.0.0'),
  BETTER_AUTH_SECRET: z.string().default('a_very_secure_random_string_of_at_least_32_characters'),
  BETTER_AUTH_URL: z.string().url().default('http://localhost:4000'),
  INNGEST_SIGNING_KEY: z.string().optional(),
  INNGEST_EVENT_KEY: z.string().optional(),
});

const parsed = serverEnvSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('❌ Invalid server environment variables:', JSON.stringify(parsed.error.format(), null, 2));
  process.exit(1);
}

export const envServer = parsed.data;
export type ServerEnv = z.infer<typeof serverEnvSchema>;

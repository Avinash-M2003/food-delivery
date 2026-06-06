import { z } from 'zod';

const clientEnvSchema = z.object({
  NEXT_PUBLIC_API_URL: z.string().url().default('http://localhost:4000'),
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
});

const rawClientEnv = {
  NEXT_PUBLIC_API_URL: typeof process !== 'undefined' ? process.env['NEXT_PUBLIC_API_URL'] : undefined,
  NEXT_PUBLIC_APP_URL: typeof process !== 'undefined' ? process.env['NEXT_PUBLIC_APP_URL'] : undefined,
};

const parsed = clientEnvSchema.safeParse(rawClientEnv);

export const envClient = parsed.success
  ? parsed.data
  : {
      NEXT_PUBLIC_API_URL: 'http://localhost:4000',
      NEXT_PUBLIC_APP_URL: 'http://localhost:3000',
    };

export type ClientEnv = z.infer<typeof clientEnvSchema>;

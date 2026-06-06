import { z } from 'zod';

const clientEnvSchema = z.object({
  NEXT_PUBLIC_APP_NAME: z.string().min(1).default('Food Delivery Platform'),
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
  NEXT_PUBLIC_API_URL: z.string().url().default('http://localhost:4000'),
  NEXT_PUBLIC_TRPC_URL: z.string().url().default('http://localhost:4000/trpc'),
  NEXT_PUBLIC_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

function loadClientEnv() {
  return {
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_TRPC_URL: process.env.NEXT_PUBLIC_TRPC_URL,
    NEXT_PUBLIC_ENV: process.env.NEXT_PUBLIC_ENV,
  };
}

const parsed = clientEnvSchema.safeParse(loadClientEnv());

if (!parsed.success) {
  const message = parsed.error.flatten().fieldErrors;
  throw new Error(`Invalid client environment variables: ${JSON.stringify(message)}`);
}

export const env = parsed.data;
export type ClientEnv = z.infer<typeof clientEnvSchema>;

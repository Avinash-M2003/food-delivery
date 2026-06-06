import { type CreateFastifyContextOptions } from '@trpc/server/adapters/fastify';
import { auth } from '../auth/index.js';
import { type RequestMetadata } from '@repo/types';

export async function createTRPCContext({ req, res }: CreateFastifyContextOptions) {
  const requestId = (req.headers['x-request-id'] as string) || Math.random().toString(36).substring(7);
  const metadata: RequestMetadata = {
    ipAddress: req.ip,
    userAgent: req.headers['user-agent'] ?? 'unknown',
    requestId,
  };

  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (!value) continue;
    if (Array.isArray(value)) {
      value.forEach((entry) => headers.append(key, entry));
    } else {
      headers.set(key, value);
    }
  }

  const sessionData = await auth.api.getSession({ headers });

  return {
    req,
    res,
    user: sessionData?.user ?? null,
    session: sessionData?.session ?? null,
    organization: sessionData?.user?.organizationId ? { id: sessionData.user.organizationId } : null,
    branch: sessionData?.user?.branchId ? { id: sessionData.user.branchId } : null,
    metadata,
  };
}

export type TRPCContext = Awaited<ReturnType<typeof createTRPCContext>>;

import fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import cookie from '@fastify/cookie';
import { fastifyTRPCPlugin } from '@trpc/server/adapters/fastify';
import { appRouter } from './routers/index.js';
import { createTRPCContext } from './context/index.js';
import { auth } from './auth/index.js';
import { logger } from '@repo/utils';
import { env } from './config/env.js';

const server = fastify({
  logger: false, // Using Pino custom logger instead
});

async function main() {
  // Security
  await server.register(helmet, {
    contentSecurityPolicy: false,
  });

  await server.register(cors, {
    origin: true,
    credentials: true,
  });

  await server.register(cookie);

  await server.register(rateLimit, {
    max: 100,
    timeWindow: '1 minute',
  });

  // Log requests
  server.addHook('onRequest', async (req) => {
    logger.info(
      {
        method: req.method,
        url: req.url,
        ip: req.ip,
      },
      'Request Started',
    );
  });

  // Better Auth Integration using standard Web requests
  server.all('/api/auth/*', async (req, reply) => {
    // Construct standard web request from Fastify raw request
    const url = `${env.BETTER_AUTH_URL}${req.url}`;
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (value) {
        if (Array.isArray(value)) {
          value.forEach((val) => headers.append(key, val));
        } else {
          headers.set(key, value);
        }
      }
    }

  server.get('/health', async (reply) =>{
    
  })

    const body = req.body ? JSON.stringify(req.body) : undefined;
    const webRequest = new Request(url, {
      method: req.method,
      headers,
      body,
    });

    const webResponse = await auth.handler(webRequest);

    // Write back response headers
    webResponse.headers.forEach((val, key) => {
      reply.header(key, val);
    });

    reply.status(webResponse.status);
    return reply.send(await webResponse.text());
  });

  // tRPC Fastify Adapter
  await server.register(fastifyTRPCPlugin, {
    prefix: '/trpc',
    useWss: false,
    trpcOptions: {
      router: appRouter,
      createContext: createTRPCContext,
      onError({ error, path }) {
        logger.error({ error, path }, 'tRPC Execution Failure');
      },
    },
  });

  const port = env.PORT;
  const host = env.HOST;

  try {
    await server.listen({ port, host });
    logger.info(`🚀 API Server listening on http://${host}:${port}`);
  } catch (err) {
    logger.error(err, 'Failed to start API Server');
    process.exit(1);
  }
}

main();

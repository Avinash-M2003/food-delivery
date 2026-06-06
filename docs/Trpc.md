# tRPC End-to-End Type Safety

tRPC bridges Fastify server and Next.js query hooks.

## Request Metadata Context

`createTRPCContext` extracts:
- Authenticated `User` and `Session`
- Scope indicators (`organizationId`, `branchId`)
- Client metadata (`ipAddress`, `userAgent`, `requestId`)

# Database Architecture & Decoupling

The database is isolated as a shared library package: `@repo/database`.

This design allows:
- **API Server**
- **Inngest Workflow Worker**
- **Future Queue Processors & Microservices**

to import the schemas and connection pools without dependencies on backend-api configurations.

## Migration Command Execution

Migrations are generated to `packages/database/drizzle` but executed from `backend/api` using Drizzle Kit.

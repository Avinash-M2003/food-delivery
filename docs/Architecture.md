# Platform System Architecture

The food delivery platform is built as a highly decoupled, modular monorepo using Turborepo and PNPM workspaces.

## Dependency Rules

To prevent database leakages and enforce strict boundaries:
```
Router (API Server)
 ↓
Service (Business Logic)
 ↓
Repository (Data Operations)
 ↓
Database Package (@repo/database)
```

- **Router -> Database**: Forbidden. Routers should only orchestrate incoming payloads and delegate to services.
- **Router -> Drizzle**: Forbidden. Drizzle is isolated inside repositories.
- **Service -> Schema**: Forbidden. Services consume abstract models and interfaces.
- **Repository**: The only layer allowed to compile SQL queries or query table definitions.

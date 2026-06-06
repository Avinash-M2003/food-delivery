# Turborepo & PNPM Workspace Configuration

The workspace isolates:
- `apps/` or core applications (`frontend/next` and `backend/api`)
- `packages/` containing shared configurations and modules
- `tooling/` for linting rules and code checking

## CI Quality Pipeline Gates

Build commands execute in order:
```
typecheck -> oxlint -> eslint -> test -> build
```

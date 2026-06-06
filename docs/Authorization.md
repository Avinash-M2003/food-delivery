# Role-Based Access Control (RBAC)

The system supports the following roles:
- `ORG_ADMIN`: Organization settings and master branches.
- `BRANCH_ADMIN`: Branch specific menus and orders dispatcher.
- `VENDOR`: Merchant specific items and opening status.
- `DELIVERY_PARTNER`: Driver tracking, location updates, and dispatch acceptances.
- `USER`: Customers browsing restaurants and buying meals.

## Procedure Implementations

Access is gated in tRPC routers using:
- `publicProcedure`: Open to public (tracks timing metric).
- `protectedProcedure`: Asserts valid session token presence.
- `roleProcedure([roles])`: Asserts session role compatibility.

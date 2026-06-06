import { router } from '../procedures/index.js';
import { authRouter } from '../modules/auth/router.js';
import { usersRouter } from '../modules/users/router.js';
import { organizationsRouter } from '../modules/organizations/router.js';
import { branchesRouter } from '../modules/branches/router.js';
import { restaurantsRouter } from '../modules/restaurants/router.js';
import { vendorsRouter } from '../modules/vendors/router.js';
import { menuRouter } from '../modules/menu/router.js';
import { ordersRouter } from '../modules/orders/router.js';
import { deliveryRouter } from '../modules/delivery/router.js';
import { paymentsRouter } from '../modules/payments/router.js';
import { notificationsRouter } from '../modules/notifications/router.js';
import { analyticsRouter } from '../modules/analytics/router.js';

export const appRouter = router({
  auth: authRouter,
  users: usersRouter,
  organizations: organizationsRouter,
  branches: branchesRouter,
  restaurants: restaurantsRouter,
  vendors: vendorsRouter,
  menu: menuRouter,
  orders: ordersRouter,
  delivery: deliveryRouter,
  payments: paymentsRouter,
  notifications: notificationsRouter,
  analytics: analyticsRouter,
});

export type AppRouter = typeof appRouter;

import { inngest } from './client.js';
import { logger } from '@repo/utils';

export const userRegisteredWorkflow = inngest.createFunction(
  { id: 'user-registered-workflow' },
  { event: 'user.registered' },
  async ({ event, step }) => {
    // Send welcome notification
    await step.run('send-welcome-notification', async () => {
      logger.info({ email: event.data.email }, 'Dispatching welcome onboarding email');
      return { success: true };
    });

    // Initialize account analytics / default profile
    await step.run('initialize-customer-profile', async () => {
      logger.info({ userId: event.data.userId }, 'Initializing default customer profile records');
      return { success: true };
    });
  },
);

export const orderLifecycleWorkflow = inngest.createFunction(
  { id: 'order-lifecycle-workflow' },
  { event: 'order.created' },
  async ({ event, step }) => {
    // 1. Notify nearby restaurant branches
    await step.run('alert-restaurant-branches', async () => {
      logger.info({ orderId: event.data.orderId }, 'Alerting restaurant kitchen dispatch screens');
      return { success: true };
    });

    // 2. Wait for cook prep delay
    await step.sleep('kitchen-cook-delay', '5m');

    // 3. Search and dispatch delivery partners
    await step.run('dispatch-delivery-matching', async () => {
      logger.info({ orderId: event.data.orderId }, 'Triggering delivery driver auto-matching query');
      return { success: true };
    });
  },
);

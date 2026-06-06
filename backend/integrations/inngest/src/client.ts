import { Inngest } from 'inngest';

export type InngestEvents = {
  'user.registered': {
    data: {
      userId: string;
      email: string;
      name: string;
    };
  };
  'otp.generated': {
    data: {
      target: string;
      code: string;
      type: 'EMAIL' | 'SMS';
    };
  };
  'order.created': {
    data: {
      orderId: string;
      customerId: string;
      totalAmount: number;
    };
  };
  'order.assigned': {
    data: {
      orderId: string;
      deliveryPartnerId: string;
    };
  };
  'delivery.completed': {
    data: {
      orderId: string;
      deliveryPartnerId: string;
      completedAt: string;
    };
  };
};

export const inngest = new Inngest({
  id: 'food-delivery-platform',
  schemas: new Inngest.Schema<InngestEvents>(),
});

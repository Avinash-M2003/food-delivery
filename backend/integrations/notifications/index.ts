import { logger } from '@repo/utils';

export interface NotificationPayload {
  recipient: string;
  subject?: string;
  body: string;
}

export interface NotificationProvider {
  send(payload: NotificationPayload): Promise<boolean>;
}

export class EmailProvider implements NotificationProvider {
  async send(payload: NotificationPayload): Promise<boolean> {
    logger.info({ recipient: payload.recipient, subject: payload.subject }, '📧 Dispatching Email via SMTP Gateway');
    return true;
  }
}

export class SMSProvider implements NotificationProvider {
  async send(payload: NotificationPayload): Promise<boolean> {
    logger.info({ recipient: payload.recipient }, '💬 Dispatching SMS via Twilio Gateway');
    return true;
  }
}

export class PushProvider implements NotificationProvider {
  async send(payload: NotificationPayload): Promise<boolean> {
    logger.info({ recipient: payload.recipient }, '🔔 Dispatching Mobile Push via FCM Gateway');
    return true;
  }
}

export class WhatsAppProvider implements NotificationProvider {
  async send(payload: NotificationPayload): Promise<boolean> {
    logger.info({ recipient: payload.recipient }, '🟢 Dispatching WhatsApp via Meta Cloud Gateway');
    return true;
  }
}

export class NotificationDispatcher {
  private providers: Record<string, NotificationProvider> = {
    email: new EmailProvider(),
    sms: new SMSProvider(),
    push: new PushProvider(),
    whatsapp: new WhatsAppProvider(),
  };

  async dispatch(
    type: 'email' | 'sms' | 'push' | 'whatsapp',
    payload: NotificationPayload,
  ): Promise<boolean> {
    const provider = this.providers[type];
    if (!provider) {
      logger.error(`Provider for type "${type}" is not registered.`);
      return false;
    }
    return provider.send(payload);
  }
}

export const notificationDispatcher = new NotificationDispatcher();

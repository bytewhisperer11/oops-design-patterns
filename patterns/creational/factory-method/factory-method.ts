// Product interface
export interface Notification {
  send(recipient: string, message: string): string;
}

// Concrete Products
class EmailNotification implements Notification {
  send(recipient: string, message: string): string {
    return `Email sent to ${recipient}: ${message}`;
  }
}

class SmsNotification implements Notification {
  send(recipient: string, message: string): string {
    return `SMS sent to ${recipient}: ${message}`;
  }
}

// Abstract Creator declaring the factory method
export abstract class NotificationService {
  protected abstract createNotification(): Notification;

  notify(recipient: string, message: string): string {
    const notification = this.createNotification();
    return notification.send(recipient, message);
  }
}

// Concrete Creators overriding the factory method
export class EmailNotificationService extends NotificationService {
  protected createNotification(): Notification {
    return new EmailNotification();
  }
}

export class SmsNotificationService extends NotificationService {
  protected createNotification(): Notification {
    return new SmsNotification();
  }
}

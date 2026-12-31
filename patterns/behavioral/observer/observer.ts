// Observer interface implemented by all subscribers
export interface Observer<T> {
  update(event: T): void;
}

// Subject / Publisher managing dynamic subscriptions
export class EventChannel<T> {
  private readonly observers: Set<Observer<T>>;

  constructor() {
    this.observers = new Set<Observer<T>>();
  }

  subscribe(observer: Observer<T>): void {
    this.observers.add(observer);
  }

  unsubscribe(observer: Observer<T>): void {
    this.observers.delete(observer);
  }

  notify(event: T): void {
    for (const observer of this.observers) {
      observer.update(event);
    }
  }

  subscriberCount(): number {
    return this.observers.size;
  }
}

// Concrete Observers
export class EmailSubscriber implements Observer<string> {
  readonly address: string;
  readonly received: string[] = [];

  constructor(address: string) {
    this.address = address;
  }

  update(event: string): void {
    this.received.push(`Email to ${this.address}: ${event}`);
  }
}

export class SlackSubscriber implements Observer<string> {
  readonly channel: string;
  readonly received: string[] = [];

  constructor(channel: string) {
    this.channel = channel;
  }

  update(event: string): void {
    this.received.push(`Slack ${this.channel}: ${event}`);
  }
}

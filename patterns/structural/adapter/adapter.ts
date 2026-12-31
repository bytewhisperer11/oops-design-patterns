// Target interface expected by client code
export interface PaymentProcessor {
  pay(amountInDollars: number): string;
}

// Adaptee: existing or third-party class with an incompatible interface
export class LegacyPaymentGateway {
  chargeCents(cents: number): string {
    return `Charged ${cents} cents via LegacyPaymentGateway`;
  }
}

// Adapter: wraps the adaptee and translates calls to match the target interface
export class LegacyPaymentAdapter implements PaymentProcessor {
  private readonly gateway: LegacyPaymentGateway;

  constructor(gateway: LegacyPaymentGateway) {
    this.gateway = gateway;
  }

  pay(amountInDollars: number): string {
    if (amountInDollars <= 0) {
      throw new RangeError("Payment amount must be greater than 0");
    }

    const cents = Math.round(amountInDollars * 100);
    return this.gateway.chargeCents(cents);
  }
}

// Client code depends only on the target interface
export function checkout(processor: PaymentProcessor, total: number): string {
  return processor.pay(total);
}

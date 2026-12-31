// Strategy interface
export interface DiscountStrategy {
  apply(amount: number): number;
}

// Concrete Strategies
export class NoDiscount implements DiscountStrategy {
  apply(amount: number): number {
    return amount;
  }
}

export class PercentageDiscount implements DiscountStrategy {
  private readonly percent: number;

  constructor(percent: number) {
    if (percent < 0 || percent > 100) {
      throw new RangeError("Discount percent must be between 0 and 100");
    }
    this.percent = percent;
  }

  apply(amount: number): number {
    return amount * (1 - this.percent / 100);
  }
}

export class FlatDiscount implements DiscountStrategy {
  private readonly discountAmount: number;

  constructor(discountAmount: number) {
    if (discountAmount < 0) {
      throw new RangeError("Discount amount cannot be negative");
    }
    this.discountAmount = discountAmount;
  }

  apply(amount: number): number {
    return Math.max(0, amount - this.discountAmount);
  }
}

// Context delegating calculation to the active strategy
export class PriceCalculator {
  private strategy: DiscountStrategy;

  constructor(strategy: DiscountStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: DiscountStrategy): void {
    this.strategy = strategy;
  }

  calculate(amount: number): number {
    if (amount < 0) {
      throw new RangeError("Amount cannot be negative");
    }
    return this.strategy.apply(amount);
  }
}

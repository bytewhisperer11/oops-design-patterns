# Four Pillars of OOP

Design patterns rely heavily on four foundational object-oriented concepts.

## 1. Encapsulation
Bundle data and the behavior that operates on it, and hide internal state behind a controlled interface.

```ts
class BankAccount {
  private balance = 0;

  deposit(amount: number): void {
    if (amount <= 0) throw new RangeError("Amount must be positive");
    this.balance += amount;
  }

  getBalance(): number {
    return this.balance;
  }
}
```

## 2. Abstraction
Expose *what* an object does without exposing *how* it does it. In TypeScript, this is commonly modeled with `interface` or `abstract class`.

```ts
interface Storage {
  save(key: string, value: string): void;
  load(key: string): string | undefined;
}
```

## 3. Inheritance
Reuse and specialize behavior from a base class (`extends`). Use it for true **is-a** relationships, and avoid deep hierarchies.

```ts
abstract class NotificationService {
  protected abstract createNotification(): { send(msg: string): string };

  notify(msg: string): string {
    return this.createNotification().send(msg);
  }
}
```

## 4. Polymorphism
Call the same method on different concrete types through a shared interface or base class, letting each object respond in its own way.

```ts
function renderAll(buttons: Array<{ render(): string }>): string[] {
  return buttons.map((button) => button.render());
}
```

## Quick Interview Comparison
- **Encapsulation vs Abstraction**: Encapsulation hides *internal state* (implementation protection); abstraction hides *complexity* (interface design).
- **Abstract Class vs Interface**: Use an `interface` for a pure contract; use an `abstract class` when subclasses share state or base workflow logic.

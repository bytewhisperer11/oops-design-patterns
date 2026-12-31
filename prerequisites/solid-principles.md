# SOLID Principles

Most Gang of Four patterns are practical applications of the SOLID principles.

| Principle | Core Idea | Related Patterns in This Repo |
| --- | --- | --- |
| **S — Single Responsibility (SRP)** | A class should have one clear reason to change. | Builder (separates construction from representation), Factory Method (isolates instantiation) |
| **O — Open/Closed (OCP)** | Open for extension, closed for modification. | Factory Method, Abstract Factory (add new subclasses/families without rewriting client code) |
| **L — Liskov Substitution (LSP)** | Subtypes must be usable anywhere their base type is expected without breaking behavior. | Factory Method, Abstract Factory (clients swap concrete implementations safely) |
| **I — Interface Segregation (ISP)** | Prefer small, focused interfaces over large catch-all ones. | Abstract Factory (focused product interfaces like `Button` and `Checkbox`) |
| **D — Dependency Inversion (DIP)** | Depend on abstractions, not concrete classes. | Abstract Factory, Factory Method (clients depend on `UIFactory` / `Notification`, not concrete classes) |

## Quick Examples

### Violation of OCP & DIP
```ts
class Notifier {
  send(type: "email" | "sms", message: string): void {
    if (type === "email") {
      // tightly coupled to email logic
    } else {
      // tightly coupled to sms logic
    }
  }
}
```

### Applying OCP & DIP
```ts
interface Notification {
  send(message: string): void;
}

class Notifier {
  private readonly channel: Notification;

  constructor(channel: Notification) {
    this.channel = channel;
  }

  send(message: string): void {
    this.channel.send(message);
  }
}
```

Adding a new channel (such as push notifications) now requires adding a new class instead of editing `Notifier`.

# Adapter Pattern

## Definition
The Adapter Pattern is a structural design pattern that allows objects with incompatible interfaces to collaborate. It wraps an existing class with a new interface expected by the client, translating calls between the two.

## Intent
- To convert the interface of a class into another interface that clients expect.
- To reuse legacy or third-party classes without modifying their source code.

## Problem
- Your application depends on a specific interface (e.g., `PaymentProcessor`), but a third-party or legacy library exposes a different method signature or data shape.
- Modifying the third-party library is impossible or undesirable, and scattering conversion logic across client code creates tight coupling.

## Solution
- Define the target interface expected by the client.
- Create an adapter class that implements the target interface and wraps an instance of the incompatible class (the adaptee).
- Translate calls and data formats inside the adapter so the client talks only to the target interface.

## Key Components
- **Target Interface:** The contract expected by client code.
- **Adaptee:** The existing or third-party class with an incompatible interface.
- **Adapter:** Implements the `Target Interface`, holds a reference to the `Adaptee`, and translates calls.
- **Client:** Works solely with the `Target Interface`.

## Structure
```mermaid
classDiagram
    class PaymentProcessor {
        <<interface>>
        +pay(amountInDollars) string
    }
    class LegacyPaymentGateway {
        +chargeCents(cents) string
    }
    class LegacyPaymentAdapter {
        -gateway: LegacyPaymentGateway
        +pay(amountInDollars) string
    }
    PaymentProcessor <|.. LegacyPaymentAdapter
    LegacyPaymentAdapter o-- LegacyPaymentGateway : wraps
```

## Implementation
- Code: [adapter.ts](./adapter.ts)

## When to Use
- When you want to integrate a third-party SDK or legacy module whose interface does not match your codebase.
- When you need to isolate interface translation logic in a single reusable class.
- When you cannot modify the source class directly.

## Benefits
- **Single Responsibility:** Separates interface translation logic from core business logic.
- **Open/Closed Principle:** Introduce new adapters without changing existing client code.
- **Reusability:** Lets existing classes work cleanly in new architectures.

## When to Avoid
- When you own both classes and can refactor the interface directly, since an extra wrapper adds unnecessary indirection.

## Summary
The Adapter Pattern bridges incompatible interfaces by wrapping an existing class behind the contract the client expects, keeping integration logic isolated and client code clean.

## What to Prepare for Interview
- **Definition and Use Case:** Explain how it reconciles incompatible interfaces (e.g., wrapping legacy payment gateways, logging SDKs, or date libraries).
- **Code Example:** Implement a target interface, an incompatible adaptee, and an object adapter wrapping it.
- **Class vs Object Adapter:** Understand that object adapters use composition (preferred in TypeScript/modern OOP), while class adapters use multiple inheritance.
- **Comparison with Other Patterns:** Contrast Adapter (changes an existing interface) with **Decorator** (adds behavior while keeping the same interface), **Facade** (simplifies a complex subsystem), and **Proxy** (controls access using the same interface).
- **Benefits and Trade-offs:** Discuss decoupling and reuse versus the extra layer of indirection.

# Strategy Pattern

## Definition
The Strategy Pattern is a behavioral design pattern that defines a family of algorithms, encapsulates each one in a separate class, and makes them interchangeable at runtime behind a common interface.

## Intent
- To decouple an algorithm's implementation from the context object that uses it.
- To replace sprawling conditional logic (`if/else` or `switch`) with clean, swappable strategy objects.

## Problem
- A class performs a task in multiple ways (e.g., sorting, compression, discount calculation, route planning), leading to bloated conditional branches.
- Adding or modifying one algorithm forces edits inside the main class, risking regressions in unrelated branches.

## Solution
- Extract each algorithm variant into its own concrete strategy class implementing a shared strategy interface.
- Have the context object hold a reference to the strategy interface and delegate execution to it.
- Allow callers to pass or swap the concrete strategy at runtime.

## Key Components
- **Strategy Interface:** Common contract implemented by all interchangeable algorithms.
- **Concrete Strategies:** Individual classes implementing specific algorithm variants.
- **Context:** Holds a reference to a `Strategy` and delegates the work without knowing concrete details.

## Structure
```mermaid
classDiagram
    class DiscountStrategy {
        <<interface>>
        +apply(amount) number
    }
    class NoDiscount {
        +apply(amount) number
    }
    class PercentageDiscount {
        -percent: number
        +apply(amount) number
    }
    class FlatDiscount {
        -discountAmount: number
        +apply(amount) number
    }
    class PriceCalculator {
        -strategy: DiscountStrategy
        +setStrategy(strategy) void
        +calculate(amount) number
    }
    DiscountStrategy <|.. NoDiscount
    DiscountStrategy <|.. PercentageDiscount
    DiscountStrategy <|.. FlatDiscount
    PriceCalculator o-- DiscountStrategy : uses
```

## Implementation
- Code: [strategy.ts](./strategy.ts)

## When to Use
- When you have multiple interchangeable variants of an algorithm and want to switch between them at runtime.
- When you want to isolate complex algorithm code from the rest of the class.
- When a class contains large `if/else` or `switch` statements choosing between behaviors.

## Benefits
- **Open/Closed Principle:** Add new strategies without changing the context class.
- **Runtime Flexibility:** Swap behavior dynamically via `setStrategy()`.
- **Composition over Inheritance:** Avoids multiplying subclasses for every behavior variant.
- **Easy Testing:** Each strategy can be tested independently.

## When to Avoid
- When there are only one or two simple variations that rarely change, as separate classes add unnecessary boilerplate.
- When callers do not need to know about or choose between algorithm variants.

## Summary
The Strategy Pattern encapsulates interchangeable algorithms behind a shared interface so a context object can delegate and swap behavior cleanly at runtime.

## What to Prepare for Interview
- **Definition and Use Case:** Explain how it isolates interchangeable algorithms (e.g., pricing/discounts, payment methods, retry policies, sorting).
- **Code Example:** Implement a strategy interface, two or three concrete strategies, and a context that delegates to the active strategy.
- **Real-World Use Cases:** Shipping/tax calculators, authentication providers, compression formats, and validation rules.
- **Comparison with Other Patterns:** Contrast Strategy (client swaps independent algorithms) with **State** (object transitions its own behavior based on internal state) and **Template Method** (uses inheritance to override steps of a fixed algorithm skeleton).
- **Benefits and Trade-offs:** Discuss extensibility and eliminating conditionals versus extra classes and client awareness of available strategies.

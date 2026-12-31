# Factory Method Pattern

## Definition
The Factory Method Pattern is a creational design pattern that defines an interface (or abstract method) for creating an object in a superclass, while allowing subclasses to decide which concrete class to instantiate. It lets a class defer instantiation to subclasses.

## Intent
- To decouple object creation from the code that uses the created object.
- To allow subclasses to extend or swap the type of object produced without modifying the base workflow.

## Problem
- Client code directly instantiates concrete classes (e.g., `new EmailNotification()`), tightly coupling business logic to specific implementations.
- Adding a new product variant forces changes across existing conditional branches (`if/else` or `switch` statements).

## Solution
- Declare an abstract creator class with a factory method that returns a product interface.
- Implement concrete creator subclasses that override the factory method to instantiate specific concrete products.
- Put shared workflow logic in the base creator so it operates only on the product interface.

## Key Components
- **Product:** Common interface shared by all objects the creator produces.
- **Concrete Product:** Specific implementations of the `Product` interface.
- **Creator:** Abstract class declaring the factory method and shared business logic using the `Product`.
- **Concrete Creator:** Subclasses that override the factory method to return a specific `Concrete Product`.

## Structure
```mermaid
classDiagram
    class Notification {
        <<interface>>
        +send(recipient, message) string
    }
    class EmailNotification {
        +send(recipient, message) string
    }
    class SmsNotification {
        +send(recipient, message) string
    }
    class NotificationService {
        <<abstract>>
        #createNotification()* Notification
        +notify(recipient, message) string
    }
    class EmailNotificationService {
        #createNotification() Notification
    }
    class SmsNotificationService {
        #createNotification() Notification
    }
    Notification <|.. EmailNotification
    Notification <|.. SmsNotification
    NotificationService <|-- EmailNotificationService
    NotificationService <|-- SmsNotificationService
    NotificationService ..> Notification : uses
    EmailNotificationService ..> EmailNotification : creates
    SmsNotificationService ..> SmsNotification : creates
```

## Implementation
- Code: [factory-method.ts](./factory-method.ts)

## When to Use
- When a class cannot anticipate the exact class of objects it must create.
- When you want subclasses or plugins to supply their own product implementations.
- When you want to localize object instantiation logic to make extension easier.

## Benefits
- **Loose Coupling:** Separates product construction from product usage.
- **Open/Closed Principle:** New product types can be added via new creator subclasses without modifying existing code.
- **Single Responsibility:** Keeps creation logic organized inside dedicated creators.

## When to Avoid
- When there is only one product type and no need for future extensibility, as subclassing adds unnecessary boilerplate.
- When you need to create families of related products together — use **Abstract Factory** instead.

## Summary
The Factory Method Pattern delegates object instantiation to subclasses through a common creation method, letting core logic stay decoupled from concrete classes and open to extension.

## What to Prepare for Interview
- **Definition and Use Case:** Explain how it defers instantiation to subclasses (e.g., notification senders, loggers, document exporters).
- **Code Example:** Implement a base creator with an abstract factory method and at least two concrete creators.
- **Real-World Use Cases:** Framework hooks, plugin loaders, cross-platform dialog/notification builders, and serializers.
- **Comparison with Other Patterns:** Contrast Factory Method (single product via inheritance) with **Abstract Factory** (families of related products via composition) and **Simple Factory** (a helper function/class, not a GoF pattern).
- **Benefits and Trade-offs:** Discuss extensibility and Open/Closed compliance versus extra subclasses when the product hierarchy grows.

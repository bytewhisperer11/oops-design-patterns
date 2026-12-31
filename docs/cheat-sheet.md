# Design Patterns Cheat Sheet

Quick comparison of the design patterns currently checked into this repository.

## Creational Patterns

| Pattern | Intent | When to Use | Key Trade-off | Folder |
| --- | --- | --- | --- | --- |
| **Abstract Factory** | Create families of related objects without naming concrete classes | UI themes, cross-platform widget sets, DB driver suites | Easy to add new families; harder to add new product types | [abstract-factory](../patterns/creational/abstract-factory/) |
| **Builder** | Construct complex objects step by step with varying configurations | HTTP requests, query builders, objects with many optional fields | Clear readable construction; overkill for simple objects | [builder](../patterns/creational/builder/) |
| **Factory Method** | Let subclasses decide which concrete product to instantiate | Notification senders, loggers, plugin hooks | Follows Open/Closed; can introduce extra subclasses | [factory-method](../patterns/creational/factory-method/) |
| **Prototype** | Create new objects by cloning an existing instance | Expensive setup, templates, duplicating configured objects | Avoids re-initialization; deep cloning nested graphs can be tricky | [prototype](../patterns/creational/prototype/) |
| **Singleton** | Ensure a class has a single instance with global access | Shared config, logger, connection pool | Controlled single instance; global state hurts testability | [singleton](../patterns/creational/singleton/) |

*Structural and Behavioral sections will be added as those patterns are checked in.*

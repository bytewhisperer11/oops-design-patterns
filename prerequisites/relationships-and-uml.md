# Class Relationships & UML

Every pattern in this repo includes a Mermaid class diagram. Understanding the six core relationships makes those diagrams easy to read and reason about.

## UML Relationship Legend

| Relationship | Meaning | Mermaid Arrow | Coupling |
| --- | --- | --- | --- |
| **Inheritance** | Is-a (extends a base class) | `Child --|> Parent` / `Parent <|-- Child` | Strongest |
| **Realization** | Implements an interface | `Impl ..|> Interface` / `Interface <|.. Impl` | Strong |
| **Composition** | Has-a with owned lifecycle (part cannot outlive whole) | `Whole *-- Part` | Strong |
| **Aggregation** | Has-a with shared/independent lifecycle | `Whole o-- Part` | Medium |
| **Association** | Long-lived reference between objects | `A --> B` | Low–Medium |
| **Dependency** | Temporary usage (parameter, return type, local variable) | `A ..> B` | Weakest |

## Visual Summary

```mermaid
classDiagram
    Parent <|-- Child : Inheritance
    Contract <|.. Implementation : Realization
    House *-- Room : Composition
    Team o-- Player : Aggregation
    Order --> Customer : Association
    Client ..> Factory : Dependency
```

## Favor Composition Over Inheritance
- **Inheritance** fixes behavior at compile time and can create brittle class explosions when combining features.
- **Composition** lets objects hold references to focused interfaces and swap behavior at runtime (used heavily across Strategy, Decorator, Bridge, and Abstract Factory).

## Other Core Design Rules
- **Program to an interface, not an implementation.**
- **Encapsulate what varies** — isolate changing parts behind a stable contract.
- **Keep coupling loose and cohesion high.**

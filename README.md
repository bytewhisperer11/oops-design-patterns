# Design Patterns

This repository is a personal reference for the 23 Gang of Four (GoF) object-oriented design patterns. Each checked-in pattern pairs concise study notes and a Mermaid class diagram with a standalone TypeScript implementation.

---

## Who It's For
- Developers learning OOP design patterns from scratch
- Engineers revising patterns for system design and coding interviews
- Anyone looking for minimal, readable TypeScript examples without framework boilerplate

## How to Use
1. Review the **Prerequisites** below if you want a refresher on OOP, SOLID, or UML diagrams.
2. Use the **Pattern Hierarchy** to see the three GoF categories and which patterns are currently checked in.
3. Open a checked-in pattern folder under `patterns/<category>/<pattern>/` to read:
   - `README.md` — definition, intent, problem/solution, Mermaid diagram, trade-offs, and interview prep prompts
   - `<pattern>.ts` — strict TypeScript implementation demonstrating the pattern
4. To explore locally:
   ```bash
   git clone https://github.com/bytewhisperer11/oops-design-patterns.git
   cd oops-design-patterns
   ```
   Individual `.ts` files can be run with a TypeScript-capable runtime (such as standard Node.js 22.18+/24+, Bun, Deno, or `tsx`).

---

## Prerequisites

Start with [prerequisites/README.md](prerequisites/) for the recommended reading order and readiness check:
- [OOP Pillars](prerequisites/oop-pillars.md) — encapsulation, abstraction, inheritance, and polymorphism
- [SOLID Principles](prerequisites/solid-principles.md) — SRP, OCP, LSP, ISP, and DIP mapped to GoF patterns
- [Class Relationships & UML](prerequisites/relationships-and-uml.md) — Mermaid class diagram arrows and composition over inheritance

---

## Pattern Hierarchy

```mermaid
flowchart TD
    DP["GoF Design Patterns (23)"]
    DP --> C["Creational (5/5) - Object creation"]
    DP --> S["Structural (3/7) - Object composition"]
    DP --> B["Behavioral (2/11) - Object communication"]

    C --> C1["Abstract Factory"]
    C --> C2["Builder"]
    C --> C3["Factory Method"]
    C --> C4["Prototype"]
    C --> C5["Singleton"]

    S --> S1["Adapter"]
    S --> S2["Bridge"]
    S --> S3["Composite"]

    B --> B1["Observer"]
    B --> B2["Strategy"]
```

### Creational (Object Creation)
- [x] [Abstract Factory](patterns/creational/abstract-factory/) — create families of related objects without specifying concrete classes
- [x] [Builder](patterns/creational/builder/) — construct complex objects step by step
- [x] [Factory Method](patterns/creational/factory-method/) — let subclasses decide which concrete class to instantiate
- [x] [Prototype](patterns/creational/prototype/) — create new objects by cloning an existing instance
- [x] [Singleton](patterns/creational/singleton/) — ensure a class has only one instance with global access

### Structural (Object Composition)
- [x] [Adapter](patterns/structural/adapter/) — make incompatible interfaces work together
- [x] [Bridge](patterns/structural/bridge/) — decouple abstraction from implementation
- [x] [Composite](patterns/structural/composite/) — compose objects into tree structures
- [ ] Decorator — attach responsibilities to objects dynamically
- [ ] Facade — provide a simplified interface to a complex subsystem
- [ ] Flyweight — share fine-grained objects efficiently
- [ ] Proxy — control access to another object

### Behavioral (Object Communication)
- [ ] Chain of Responsibility — pass requests along a chain of handlers
- [ ] Command — encapsulate a request as an object
- [ ] Interpreter — evaluate sentences in a simple language grammar
- [ ] Iterator — traverse a collection without exposing its internals
- [ ] Mediator — centralize complex communication between objects
- [ ] Memento — capture and restore an object's internal state
- [x] [Observer](patterns/behavioral/observer/) — notify dependents automatically when state changes
- [ ] State — alter behavior when internal state changes
- [x] [Strategy](patterns/behavioral/strategy/) — make a family of algorithms interchangeable
- [ ] Template Method — define an algorithm skeleton and defer steps to subclasses
- [ ] Visitor — separate operations from the objects they operate on

---

## Reference
- *Design Patterns: Elements of Reusable Object-Oriented Software* — Gang of Four ([`references/GoF.pdf`](references/GoF.pdf))

---

## Contributing

Contributions are welcome. Fork the repository, add a pattern under `patterns/<category>/<pattern-name>/` (`README.md` + `<pattern-name>.ts`), and open a pull request.

---

## Contact

[GitHub Profile](https://github.com/bytewhisperer11)

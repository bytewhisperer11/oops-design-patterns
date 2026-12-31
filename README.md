# Design Patterns

Notes, Mermaid diagrams, and TypeScript implementations for **object-oriented design patterns** (Gang of Four), aimed at helping developers learn, apply, and prepare for interviews.

---

## About
This repository is a personal reference for the 23 Gang of Four (GoF) object-oriented design patterns. Each checked-in pattern pairs concise study notes and a Mermaid class diagram with a standalone TypeScript implementation.

## Who It's For
- Developers learning OOP design patterns from scratch
- Engineers revising patterns for system design and coding interviews
- Anyone looking for minimal, readable TypeScript examples without framework boilerplate

## How to Use
1. New to OOP or UML? Start with [Prerequisites](prerequisites/) for a quick refresher on OOP pillars, SOLID, and class relationships.
2. Use the **Pattern Hierarchy** below to see the three GoF categories and which patterns are currently available.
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

## Pattern Hierarchy

```mermaid
flowchart TD
    DP["GoF Design Patterns (23)"]
    DP --> C["Creational (5) - Object creation"]
    DP --> S["Structural (7) - Object composition"]
    DP --> B["Behavioral (11) - Object communication"]

    C --> C1["Abstract Factory (done)"]
    C --> C2["Builder (done)"]
    C --> C3["Factory Method (done)"]
    C --> C4["Prototype (done)"]
    C --> C5["Singleton (done)"]
```

### Creational (Object Creation)
- [x] [Abstract Factory](patterns/creational/abstract-factory/) — create families of related objects without specifying concrete classes
- [x] [Builder](patterns/creational/builder/) — construct complex objects step by step
- [x] [Factory Method](patterns/creational/factory-method/) — let subclasses decide which concrete class to instantiate
- [x] [Prototype](patterns/creational/prototype/) — create new objects by cloning an existing instance
- [x] [Singleton](patterns/creational/singleton/) — ensure a class has only one instance with global access

### Structural (Object Composition)
- [ ] Adapter — make incompatible interfaces work together
- [ ] Bridge — decouple abstraction from implementation
- [ ] Composite — compose objects into tree structures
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
- [ ] Observer — notify dependents automatically when state changes
- [ ] State — alter behavior when internal state changes
- [ ] Strategy — make a family of algorithms interchangeable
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

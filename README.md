# Design Patterns

Notes, Mermaid diagrams, and TypeScript implementations for **object-oriented design patterns** (Gang of Four), aimed at helping developers learn, apply, and prepare for interviews.

---

## Features
- **Beginner & Interview Friendly**: Concise notes covering intent, trade-offs, UML diagrams, and interview prep.
- **TypeScript Examples**: Each checked-in pattern includes a strict TypeScript implementation.
- **GoF Taxonomy**: Patterns are organized into Creational, Structural, and Behavioral categories.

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

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/bytewhisperer11/oops-design-patterns.git
   cd oops-design-patterns
   ```
2. Open any checked-in pattern under `patterns/creational/` to read its notes, Mermaid diagram, and TypeScript example.
   You can run individual `.ts` files with a TypeScript-capable runtime (such as standard Node.js 22.18+/24+, Bun, Deno, or `tsx`).

---

## Reference
- *Design Patterns: Elements of Reusable Object-Oriented Software* — Gang of Four ([`references/GoF.pdf`](references/GoF.pdf))

---

## Contributing

Contributions are welcome. Fork the repository, add a pattern under `patterns/<category>/<pattern-name>/` (`README.md` + `<pattern-name>.ts`), and open a pull request.

---

## Contact

[GitHub Profile](https://github.com/bytewhisperer11)

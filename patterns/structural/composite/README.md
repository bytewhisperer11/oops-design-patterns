# Composite Pattern

## Definition
The Composite Pattern is a structural design pattern that lets you compose objects into tree structures to represent part-whole hierarchies, allowing clients to treat individual objects (leaves) and compositions of objects (containers) uniformly.

## Intent
- To represent hierarchical tree structures (such as files and folders, UI widgets, or organization charts).
- To let client code invoke the same operations on single objects and nested groups without type-checking whether an item is a leaf or a container.

## Problem
- Imagine calculating the total size of a directory that contains both files and nested subdirectories.
- If client code checks `if (item instanceof Folder)` everywhere, tree traversal logic becomes duplicated, brittle, and tightly coupled to concrete classes.

## Solution
- Define a shared **Component** interface (`FileSystemNode`) with common operations like `getSize()` and `describe()`.
- Implement **Leaf** (`FileItem`) to return its own value directly.
- Implement **Composite** (`Folder`) to store child `FileSystemNode` references and delegate `getSize()` / `describe()` recursively to all children.

## Key Components
- **Component (`FileSystemNode`):** Common interface implemented by both leaves and composites.
- **Leaf (`FileItem`):** Represents end objects in the tree with no children.
- **Composite (`Folder`):** Stores child components, manages `add()` / `remove()`, and aggregates results recursively.
- **Client:** Works with any node purely through the `FileSystemNode` interface.

## Structure
```mermaid
classDiagram
    class FileSystemNode {
        <<interface>>
        +name: string
        +getSize() number
        +describe(indent?: string) string
    }
    class FileItem {
        +name: string
        -sizeKb: number
        +getSize() number
        +describe(indent?: string) string
    }
    class Folder {
        +name: string
        -children: FileSystemNode[]
        +add(node: FileSystemNode) void
        +remove(node: FileSystemNode) void
        +getSize() number
        +describe(indent?: string) string
    }
    FileSystemNode <|.. FileItem
    FileSystemNode <|.. Folder
    Folder o-- FileSystemNode : contains
```

## Implementation
- Code: [composite.ts](./composite.ts)

## When to Use
- When your domain naturally forms a tree or part-whole hierarchy (file systems, DOM/UI component trees, nested menus, arithmetic expression trees).
- When callers should treat single elements and recursive groups identically.

## Benefits
- **Uniformity:** Eliminates branching (`instanceof` checks) in client code when working with trees.
- **Open/Closed Principle:** Introduce new leaf or container types without changing existing traversal code.
- **Natural Recursion:** Tree-wide calculations (`getSize`, `render`, `cost`) stay concise and localized.

## When to Avoid
- When leaves and composites have very few operations in common, forcing an awkward shared interface.
- When strict compile-time constraints are needed on which child types a specific container can accept.

## Summary
The Composite Pattern unifies leaves and recursive containers behind one interface so clients can traverse and aggregate complex tree hierarchies uniformly.

## What to Prepare for Interview
- **Definition and Use Case:** Explain how part-whole trees let clients call one method (`getSize()`, `render()`) on both a single leaf and an entire subtree.
- **Code Example:** Implement `Component`, `Leaf`, and `Composite` with recursive delegation (`reduce` over children).
- **Safety vs Transparency Trade-off:** Discuss whether `add()` / `remove()` belong on the `Component` interface (uniformity/transparency) or only on `Composite` (type safety so leaves cannot accidentally be mutated).
- **Composite vs Decorator:** Both wrap components recursively, but **Composite** aggregates multiple children to form a tree, whereas **Decorator** wraps a single component to add responsibilities.

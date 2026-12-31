# Design Patterns

This repository contains notes, Mermaid diagrams, and TypeScript implementations for **object-oriented design patterns**. It is aimed at helping developers learn, apply, and prepare for interviews using practical examples.

---

## 🚀 Features
- **Beginner & Interview Friendly**: Concise notes with intent, trade-offs, UML diagrams, and interview prep prompts.
- **TypeScript Examples**: Each pattern includes a strict TypeScript implementation.
- **Organized Structure**: Co-located `README.md` and `.ts` files inside `patterns/<category>/<pattern>/`.

---

## 📂 Repository Structure

```plaintext
oops-design-patterns/
├── .github/
│   └── ISSUE_TEMPLATE/
│       └── feature_request.md
├── docs/
│   ├── cheat-sheet.md
│   └── references.md
├── patterns/
│   └── creational/
│       ├── abstract-factory/
│       │   ├── README.md
│       │   └── abstract-factory.ts
│       ├── builder/
│       │   ├── README.md
│       │   └── builder.ts
│       ├── factory-method/
│       │   ├── README.md
│       │   └── factory-method.ts
│       ├── prototype/
│       │   ├── README.md
│       │   └── prototype.ts
│       └── singleton/
│           ├── README.md
│           └── singleton.ts
├── Resources/
│   └── GoF.pdf
├── index.html
├── package.json
├── tsconfig.json
├── .gitignore
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
├── README.md
└── SECURITY.md
```

---

## 📖 Checked-In Patterns

### Creational Patterns
- [Abstract Factory](patterns/creational/abstract-factory/)
- [Builder](patterns/creational/builder/)
- [Factory Method](patterns/creational/factory-method/)
- [Prototype](patterns/creational/prototype/)
- [Singleton](patterns/creational/singleton/)

See the [Cheat Sheet](docs/cheat-sheet.md) for a quick side-by-side comparison and [References](docs/references.md) for further reading.

---

## 🛠️ Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/bytewhisperer11/oops-design-patterns.git
   cd oops-design-patterns
   ```
2. Install dev dependencies (TypeScript):
   ```bash
   npm install
   ```
3. Type-check and build:
   ```bash
   npm run typecheck
   npm run build
   ```

---

## 🤝 Contributing

Contributions are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for folder conventions and workflow guidelines.

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).

---

## 📧 Contact

For questions or suggestions, feel free to reach out:  
[GitHub Profile](https://github.com/bytewhisperer11)

---

## 🚧 Work in Progress

New **Structural** and **Behavioral** patterns will be added under `patterns/` as they are implemented.

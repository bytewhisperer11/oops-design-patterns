# Contributing to oops-design-patterns

Thank you for considering contributing to this repository! This document outlines the process and conventions we follow.

---

## Ways to Contribute

### 1. Reporting Issues
If you find a bug, have a feature request, or notice something missing in the documentation, please [create an issue](https://github.com/bytewhisperer11/oops-design-patterns/issues) using the appropriate template.

When reporting an issue, include:
- A clear and descriptive title.
- A detailed description of the problem or request.
- Relevant file paths, screenshots, or code snippets.

### 2. Adding a New Pattern
Place each pattern under `patterns/<category>/<pattern-name>/` using `kebab-case`:
- `README.md` — definition, intent, problem/solution, Mermaid diagram, trade-offs, and interview prep.
- `<pattern-name>.ts` — clean, strict TypeScript implementation.

Update [README.md](README.md) and [docs/cheat-sheet.md](docs/cheat-sheet.md) to link the new pattern.

### 3. Updating Documentation
You can help improve documentation by fixing typos, clarifying explanations, refining diagrams, or adding references in `docs/references.md`.

---

## Workflow for Contributing

1. **Fork the repository** on GitHub.
2. **Clone your fork:**
   ```bash
   git clone https://github.com/<your-username>/oops-design-patterns.git
   cd oops-design-patterns
   ```
3. **Create a branch:**
   ```bash
   git checkout -b add-<pattern-name>
   ```
4. **Verify your changes:**
   ```bash
   npm install
   npm run typecheck
   npm run build
   ```
5. **Commit and open a pull request** against `main`.

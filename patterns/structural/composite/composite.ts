// Component interface shared by both leaves (files) and composites (folders)
export interface FileSystemNode {
  readonly name: string;
  getSize(): number;
  describe(indent?: string): string;
}

// Leaf: represents an individual item with no children
export class FileItem implements FileSystemNode {
  readonly name: string;
  private readonly sizeKb: number;

  constructor(name: string, sizeKb: number) {
    if (sizeKb < 0) {
      throw new RangeError("File size cannot be negative");
    }
    this.name = name;
    this.sizeKb = sizeKb;
  }

  getSize(): number {
    return this.sizeKb;
  }

  describe(indent = ""): string {
    return `${indent}${this.name} (${this.sizeKb} KB)`;
  }
}

// Composite: holds child FileSystemNode items (files or nested folders)
export class Folder implements FileSystemNode {
  readonly name: string;
  private readonly children: FileSystemNode[] = [];

  constructor(name: string) {
    this.name = name;
  }

  add(node: FileSystemNode): void {
    this.children.push(node);
  }

  remove(node: FileSystemNode): void {
    const index = this.children.indexOf(node);
    if (index !== -1) {
      this.children.splice(index, 1);
    }
  }

  getChildren(): readonly FileSystemNode[] {
    return this.children;
  }

  getSize(): number {
    return this.children.reduce((total, child) => total + child.getSize(), 0);
  }

  describe(indent = ""): string {
    const header = `${indent}${this.name}/ (${this.getSize()} KB)`;
    if (this.children.length === 0) {
      return header;
    }
    const lines = this.children.map((child) => child.describe(`${indent}  `));
    return `${header}\n${lines.join("\n")}`;
  }
}

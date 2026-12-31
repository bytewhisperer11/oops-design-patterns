// Prototype Interface
export interface Prototype<T> {
  clone(): T;
}

export interface DocumentMetadata {
  author: string;
  tags: string[];
}

// Concrete Prototype with deep cloning for nested fields
export class DocumentTemplate implements Prototype<DocumentTemplate> {
  title: string;
  body: string;
  metadata: DocumentMetadata;

  constructor(title: string, body: string, metadata: DocumentMetadata) {
    this.title = title;
    this.body = body;
    this.metadata = metadata;
  }

  clone(): DocumentTemplate {
    return new DocumentTemplate(this.title, this.body, {
      author: this.metadata.author,
      tags: [...this.metadata.tags],
    });
  }
}

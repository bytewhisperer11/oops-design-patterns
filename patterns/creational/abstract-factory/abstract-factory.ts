// Abstract Products
export interface Button {
  render(): string;
}

export interface Checkbox {
  render(): string;
  isChecked(): boolean;
}

// Abstract Factory
export interface UIFactory {
  createButton(label: string): Button;
  createCheckbox(checked: boolean): Checkbox;
}

// Concrete Products: Windows family
class WindowsButton implements Button {
  private readonly label: string;

  constructor(label: string) {
    this.label = label;
  }

  render(): string {
    return `[Windows Button: ${this.label}]`;
  }
}

class WindowsCheckbox implements Checkbox {
  private readonly checked: boolean;

  constructor(checked: boolean) {
    this.checked = checked;
  }

  render(): string {
    return `[Windows Checkbox: ${this.checked ? "x" : " "}]`;
  }

  isChecked(): boolean {
    return this.checked;
  }
}

// Concrete Products: macOS family
class MacOSButton implements Button {
  private readonly label: string;

  constructor(label: string) {
    this.label = label;
  }

  render(): string {
    return `(macOS Button: ${this.label})`;
  }
}

class MacOSCheckbox implements Checkbox {
  private readonly checked: boolean;

  constructor(checked: boolean) {
    this.checked = checked;
  }

  render(): string {
    return `(macOS Checkbox: ${this.checked ? "✓" : " "})`;
  }

  isChecked(): boolean {
    return this.checked;
  }
}

// Concrete Factories
export class WindowsUIFactory implements UIFactory {
  createButton(label: string): Button {
    return new WindowsButton(label);
  }

  createCheckbox(checked: boolean): Checkbox {
    return new WindowsCheckbox(checked);
  }
}

export class MacOSUIFactory implements UIFactory {
  createButton(label: string): Button {
    return new MacOSButton(label);
  }

  createCheckbox(checked: boolean): Checkbox {
    return new MacOSCheckbox(checked);
  }
}

// Client code depends only on the abstract factory and product interfaces
export function renderDialog(
  factory: UIFactory,
  buttonLabel: string,
  accepted: boolean,
): { button: string; checkbox: string } {
  const button = factory.createButton(buttonLabel);
  const checkbox = factory.createCheckbox(accepted);

  return {
    button: button.render(),
    checkbox: checkbox.render(),
  };
}

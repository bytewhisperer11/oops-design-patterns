// Implementor interface defining primitive device operations
export interface Device {
  readonly name: string;
  isPowered(): boolean;
  powerOn(): void;
  powerOff(): void;
  getVolume(): number;
  setVolume(percent: number): void;
}

// Concrete Implementors
export class TvDevice implements Device {
  readonly name = "TV";
  private powered = false;
  private volume = 25;

  isPowered(): boolean {
    return this.powered;
  }

  powerOn(): void {
    this.powered = true;
  }

  powerOff(): void {
    this.powered = false;
  }

  getVolume(): number {
    return this.volume;
  }

  setVolume(percent: number): void {
    this.volume = Math.max(0, Math.min(100, percent));
  }
}

export class SpeakerDevice implements Device {
  readonly name = "Smart Speaker";
  private powered = true;
  private volume = 40;

  isPowered(): boolean {
    return this.powered;
  }

  powerOn(): void {
    this.powered = true;
  }

  powerOff(): void {
    this.powered = false;
  }

  getVolume(): number {
    return this.volume;
  }

  setVolume(percent: number): void {
    this.volume = Math.max(0, Math.min(100, percent));
  }
}

// Abstraction holding a bridge reference to a Device implementor
export class RemoteControl {
  protected readonly device: Device;

  constructor(device: Device) {
    this.device = device;
  }

  togglePower(): string {
    if (this.device.isPowered()) {
      this.device.powerOff();
      return `${this.device.name}: powered OFF`;
    }
    this.device.powerOn();
    return `${this.device.name}: powered ON`;
  }

  volumeUp(step = 10): string {
    const next = Math.min(100, this.device.getVolume() + step);
    this.device.setVolume(next);
    return `${this.device.name}: volume set to ${this.device.getVolume()}%`;
  }

  volumeDown(step = 10): string {
    const next = Math.max(0, this.device.getVolume() - step);
    this.device.setVolume(next);
    return `${this.device.name}: volume set to ${this.device.getVolume()}%`;
  }
}

// Refined Abstraction extending control features independently of devices
export class SmartRemote extends RemoteControl {
  mute(): string {
    this.device.setVolume(0);
    return `${this.device.name}: muted (0%)`;
  }
}

// Singleton managing shared application configuration
export class AppConfig {
  private static instance: AppConfig | undefined;
  private readonly settings: Map<string, string>;

  private constructor() {
    this.settings = new Map<string, string>();
  }

  static getInstance(): AppConfig {
    if (!AppConfig.instance) {
      AppConfig.instance = new AppConfig();
    }
    return AppConfig.instance;
  }

  set(key: string, value: string): void {
    this.settings.set(key, value);
  }

  get(key: string): string | undefined {
    return this.settings.get(key);
  }

  clear(): void {
    this.settings.clear();
  }
}

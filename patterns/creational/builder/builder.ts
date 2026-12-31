export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

// Product
export interface HttpRequest {
  readonly method: HttpMethod;
  readonly url: string;
  readonly headers: Readonly<Record<string, string>>;
  readonly queryParams: Readonly<Record<string, string>>;
  readonly body: string | undefined;
  readonly timeoutMs: number;
}

// Builder Interface
export interface RequestBuilder {
  setMethod(method: HttpMethod): this;
  setUrl(url: string): this;
  addHeader(key: string, value: string): this;
  addQueryParam(key: string, value: string): this;
  setJsonBody(payload: unknown): this;
  setTimeout(timeoutMs: number): this;
  build(): HttpRequest;
}

// Concrete Builder
export class HttpRequestBuilder implements RequestBuilder {
  private method: HttpMethod = "GET";
  private url = "";
  private headers: Record<string, string> = {};
  private queryParams: Record<string, string> = {};
  private body: string | undefined;
  private timeoutMs = 5000;

  setMethod(method: HttpMethod): this {
    this.method = method;
    return this;
  }

  setUrl(url: string): this {
    this.url = url.trim();
    return this;
  }

  addHeader(key: string, value: string): this {
    this.headers[key] = value;
    return this;
  }

  addQueryParam(key: string, value: string): this {
    this.queryParams[key] = value;
    return this;
  }

  setJsonBody(payload: unknown): this {
    this.body = JSON.stringify(payload);
    this.headers["Content-Type"] = "application/json";
    return this;
  }

  setTimeout(timeoutMs: number): this {
    if (timeoutMs <= 0) {
      throw new RangeError("timeoutMs must be greater than 0");
    }
    this.timeoutMs = timeoutMs;
    return this;
  }

  build(): HttpRequest {
    if (!this.url) {
      throw new Error("Request URL is required");
    }

    const request: HttpRequest = {
      method: this.method,
      url: this.url,
      headers: { ...this.headers },
      queryParams: { ...this.queryParams },
      body: this.body,
      timeoutMs: this.timeoutMs,
    };

    return request;
  }
}

// Optional Director for common request presets
export class RequestDirector {
  static createJsonPost(url: string, payload: unknown): HttpRequest {
    return new HttpRequestBuilder()
      .setMethod("POST")
      .setUrl(url)
      .addHeader("Accept", "application/json")
      .setJsonBody(payload)
      .setTimeout(10000)
      .build();
  }
}

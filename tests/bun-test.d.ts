declare module 'bun:test' {
  export function describe(name: string, fn: () => void): void;
  export function test(name: string, fn: () => void | Promise<void>): void;
  export interface Matchers<T = unknown> {
    toBe(expected: T): void;
    toEqual(expected: T): void;
    toContain(expected: unknown): void;
    toBeNull(): void;
    not: Matchers<T>;
  }
  export function expect<T>(actual: T): Matchers<T>;
}

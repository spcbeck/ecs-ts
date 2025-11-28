export type Entity = number;
export type ComponentType<T = any> = new (...args: any[]) => T;

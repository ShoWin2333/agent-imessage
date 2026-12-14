/** A timeout/abort means delivery is ambiguous; it never causes an automatic retry. */
export declare function bounded<T>(promise: Promise<T>, timeoutMs: number, signal?: AbortSignal): Promise<T>;
//# sourceMappingURL=delivery.d.ts.map
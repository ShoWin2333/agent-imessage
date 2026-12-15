/** Internal diagnostic sink. Provider details are untrusted and must never be serialized directly. */
export type ChannelLog = (event: string, detail?: unknown) => void;
/** Default sink for tests and for call sites that do not pass one. */
export declare const silentLog: ChannelLog;
/** Keep diagnostic identity, never arbitrary provider messages or objects. */
export declare function sanitizeDetail(detail: unknown): string;
/** Reject when `work` does not settle inside `ms`, without cancelling it. */
export declare function withDeadline<T>(work: Promise<T>, ms: number, label?: string): Promise<T>;
//# sourceMappingURL=log.d.ts.map
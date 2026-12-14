import type { PluginErrorCode, PublicPluginError } from './types.js';
/** Internal error carrying an already-redacted public representation. */
export declare class PluginError extends Error {
    /** Stable public code. */
    readonly code: PluginErrorCode;
    /** Optional public-only identifiers. */
    readonly details: string[] | undefined;
    /** Construct one safe plugin failure. */
    constructor(code: PluginErrorCode, message: string, details?: string[], options?: ErrorOptions);
    /** Return the JSON-safe public representation. */
    public(): PublicPluginError;
}
//# sourceMappingURL=transport-error.d.ts.map
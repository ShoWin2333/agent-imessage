/** Internal error carrying an already-redacted public representation. */
export class PluginError extends Error {
    /** Stable public code. */
    code;
    /** Optional public-only identifiers. */
    details;
    /** Construct one safe plugin failure. */
    constructor(code, message, details, options) {
        super(message, options);
        this.name = 'PluginError';
        this.code = code;
        this.details = details;
    }
    /** Return the JSON-safe public representation. */
    public() {
        return {
            code: this.code,
            message: this.message,
            ...(this.details === undefined ? {} : { details: [...this.details] }),
        };
    }
}
//# sourceMappingURL=transport-error.js.map
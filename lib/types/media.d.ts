/** Bytes and safe metadata for one outbound media send across the Spectrum seam. */
export interface OutboundMediaPayload {
    /** File contents already bounded by the configured size limit. */
    bytes: Buffer;
    /** Basename only; never a path. */
    name: string;
    /** MIME type derived from the allowed extension set. */
    mimeType: string;
}
/** Structural subset of the agent-composed fs service; opaque keys stay opaque. */
export interface OutboundMediaTarget {
    readonly displayPath: string;
}
export interface OutboundMediaReader<T extends OutboundMediaTarget = OutboundMediaTarget> {
    resolve(path: string, opts?: {
        cwd?: string;
        signal?: AbortSignal;
    }): Promise<T>;
    processPath(target: T): string;
    contains(parent: T, child: T): boolean;
    stat(target: T, signal?: AbortSignal): Promise<{
        type: 'file' | 'directory' | 'other';
        size?: number;
    } | undefined>;
    readBytes(target: T, signal: AbortSignal | undefined, maxBytes: number): Promise<Uint8Array>;
}
/** Audio extensions accepted by `send_imessage_voice`. */
export declare const OUTBOUND_AUDIO_EXTENSIONS: string[];
/** Default host limit for outbound media reads (20 MiB). */
export declare const DEFAULT_MAX_OUTBOUND_MEDIA_BYTES: number;
type MediaKind = 'file' | 'audio' | 'image';
/**
 * Resolve, validate, and bounded-read one workspace file. Actual agent tools must
 * supply their composed fs reader after approval; omitting it uses local Node fs
 * for existing trusted callers. Reader errors are never retried via raw fs.
 */
export declare function loadOutboundMedia<T extends OutboundMediaTarget = OutboundMediaTarget>(input: {
    rawPath: string;
    kind: MediaKind;
    workspaceCwd: string;
    maxBytes: number;
    signal: AbortSignal;
    reader?: OutboundMediaReader<T>;
}): Promise<OutboundMediaPayload>;
export {};
//# sourceMappingURL=media.d.ts.map
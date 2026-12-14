import type { OutboundMediaPayload } from '../media.js';
/** sendVoice accepts Ogg Opus, MP3 and M4A, not arbitrary audio (e.g. WAV). */
export declare function supportsTelegramVoice(media: OutboundMediaPayload): boolean;
export declare class TelegramError extends Error {
    readonly code: number;
    readonly retryAfter: number;
    constructor(code: number, retryAfter?: number);
}
/** Fixed origin, bounded responses and sanitized errors: token URLs never escape. */
export declare class TelegramApi {
    private readonly fetcher;
    constructor(fetcher?: typeof fetch);
    request(token: string, method: string, body: Record<string, unknown> | FormData, signal: AbortSignal): Promise<unknown>;
    photo(token: string, chat: string, media: OutboundMediaPayload, signal: AbortSignal): Promise<void>;
    voice(token: string, chat: string, media: OutboundMediaPayload, signal: AbortSignal): Promise<void>;
    file(token: string, chat: string, media: OutboundMediaPayload, signal: AbortSignal): Promise<void>;
}
//# sourceMappingURL=telegram-api.d.ts.map
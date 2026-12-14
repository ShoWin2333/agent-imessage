import type { WeixinCredential } from '../channels/state.js';
import { type OutboundMediaPayload } from '../media.js';
export declare const WEIXIN_BASE = "https://ilinkai.weixin.qq.com/";
export declare class WeixinError extends Error {
    readonly code: string;
    constructor(code: string, message: string);
}
export declare function weixinUrl(value: string): string;
export declare function apiBase(value: string): string;
export declare function record(value: unknown): Record<string, unknown>;
export declare function string(value: unknown): string;
export declare class WeixinApi {
    private readonly fetcher;
    constructor(fetcher?: typeof fetch);
    request(base: string, endpoint: string, body: unknown, token?: string, signal?: AbortSignal, timeout?: number): Promise<Record<string, unknown>>;
    begin(signal?: AbortSignal): Promise<{
        qrcode: string;
        url: string;
    }>;
    poll(qrcode: string, base: string, verifyCode: string, signal: AbortSignal): Promise<Record<string, unknown>>;
    notify(c: WeixinCredential, state: 'start' | 'stop', signal: AbortSignal): Promise<Record<string, unknown>>;
    updates(credential: WeixinCredential, cursor: string, signal: AbortSignal): Promise<Record<string, unknown>>;
    send(credential: WeixinCredential, user: string, context: string, text: string, signal: AbortSignal): Promise<Record<string, unknown>>;
    private sendItems;
    typing(c: WeixinCredential, user: string, context: string, signal: AbortSignal): Promise<void>;
    image(c: WeixinCredential, user: string, context: string, media: OutboundMediaPayload, signal: AbortSignal): Promise<void>;
    file(c: WeixinCredential, user: string, context: string, media: OutboundMediaPayload, signal: AbortSignal): Promise<void>;
    private upload;
}
export declare function pause(signal: AbortSignal, ms?: number): Promise<void>;
//# sourceMappingURL=weixin-api.d.ts.map
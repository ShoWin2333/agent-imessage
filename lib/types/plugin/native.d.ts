import type { Context } from '@deepseek-ai/cordis';
import { type SessionEvent } from '@deepseek-ai/dsh-session';
import type { NativeHost, NativeSession, NativeResult, NativePreferences } from './bridge.js';
import { type LegacySessionIdentity } from './identity.js';
import type { QQPresentationOptions } from './qqbot-presentation.js';
declare module '@deepseek-ai/dsh-llm' {
    interface MessageSourceMap {
        'dsh-channels': {
            kind: 'dsh-channels';
        };
    }
}
export declare function textOf(content: readonly unknown[]): string;
/** Read the call config of the newest logged request header; DSH 0.3.0 dropped the `foldRequestHeader` helper. */
export declare function latestRequestConfig(events: readonly SessionEvent[]): import("@deepseek-ai/dsh-llm").LlmCallConfig | undefined;
/** Fold native log boundaries, including claimed input rejected before user/message. */
export declare function resultFromEvents(events: readonly SessionEvent[], inputId: string): NativeResult | undefined;
export declare class DshNativeHost implements NativeHost {
    private readonly ctx;
    private readonly cwd;
    private readonly permissionPreset;
    private readonly binding;
    private readonly model?;
    private readonly legacyIdentity?;
    private readonly channelKind?;
    private readonly lifetime;
    private readonly qqVision?;
    private readonly qqOptions;
    private preferences;
    configure(preferences: NativePreferences): void;
    constructor(ctx: Context, cwd: string, permissionPreset: string, binding: string, model?: {
        provider: string;
        model: string;
        reasoningEffort?: string | undefined;
    } | undefined, legacyIdentity?: LegacySessionIdentity | undefined, channelKind?: string | undefined, lifetime?: Context, qqVision?: {
        provider: string;
        model: string;
    } | undefined, qqOptions?: QQPresentationOptions & {
        streaming?: boolean;
    });
    inspect(sessionId: string, inputId: string): Promise<NativeResult | undefined>;
    open(id?: string, bindingSignal?: AbortSignal): Promise<NativeSession>;
    private openSession;
    private flush;
    private attach;
    private bind;
}
//# sourceMappingURL=native.d.ts.map
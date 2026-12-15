import type { BindingCommands } from './commands.js';
import { type ChannelLog } from '../shared/log.js';
import type { LegacySessionIdentity } from './identity.js';
import type { ApprovalOutcome } from '@deepseek-ai/dsh-user-approval';
import type { ApprovalInteraction, InteractionHandlers } from './interaction-types.js';
import type { ChannelMessage } from '../channels/types.js';
import type { MediaHandler, MediaInteraction, MediaDeliveryResult, StoredMediaReceipt } from './media-delivery.js';
export interface NativeResult {
    text: string;
    reason: string;
    suppressed?: boolean | undefined;
}
export interface NativeSession {
    readonly id: string;
    isLive?(): boolean;
    submit(id: string, text: string, progress: () => void, interactions?: InteractionHandlers, media?: MediaHandler, stream?: (text: string) => void, notice?: (text: string) => Promise<void>): {
        admitted: Promise<void>;
        result: Promise<NativeResult>;
    };
    cancel(): void;
    close(): Promise<void>;
}
export interface NativePreferences {
    model?: {
        provider: string;
        model: string;
    } | undefined;
    preset?: string | undefined;
}
export interface NativeHost {
    configure?(preferences: NativePreferences): void;
    open(id?: string, signal?: AbortSignal): Promise<NativeSession>;
    inspect(sessionId: string, inputId: string): Promise<NativeResult | undefined>;
}
/** Receipts track delivery only. DSH remains the execution and inbox authority. */
export interface Receipt {
    id: string;
    inputId: string;
    sessionId: string;
    delivery: 'pending' | 'sending' | 'sent' | 'uncertain';
    result?: NativeResult | undefined;
    media?: StoredMediaReceipt[] | undefined;
}
export interface BindingState {
    scopeKey?: string | undefined;
    preferences?: NativePreferences | undefined;
    sessionId?: string | undefined;
    receipts: Receipt[];
    legacyIdentity?: LegacySessionIdentity | undefined;
}
export interface BindingStore {
    read(): BindingState;
    write(value: BindingState): Promise<void>;
}
/** One verified channel binding. No session adoption, cross-chat switch, or prompt replay. */
export declare class ChannelBridge {
    private readonly host;
    private readonly store;
    private readonly commands?;
    private readonly log;
    private session;
    private tail;
    private readonly work;
    private readonly receiving;
    private readonly delivering;
    private readonly executing;
    private readonly bindingStop;
    private closed;
    private generation;
    private connected;
    private readonly interactions;
    constructor(host: NativeHost, store: BindingStore, commands?: BindingCommands | undefined, log?: ChannelLog);
    setConnected(healthy: boolean): void;
    approveShared(scope: ApprovalInteraction, destination: () => Promise<ChannelMessage>, settled: Promise<ApprovalOutcome>): Promise<ApprovalOutcome>;
    deliverExternal(id: string, sessionId: string, result: NativeResult, destination: (id: string) => Promise<ChannelMessage>): Promise<void>;
    private serial;
    /** Recovery never resubmits input or retries an ambiguous external send. */
    recover(delivery: (id: string) => Promise<ChannelMessage>): Promise<void>;
    private recoverPending;
    /** Resolve after durable admission, keeping the channel free for /cancel. */
    receive(message: ChannelMessage): Promise<void>;
    private execute;
    deliverExternalMedia(message: ChannelMessage, request: MediaInteraction): Promise<MediaDeliveryResult>;
    private sendMedia;
    private replace;
    private deliver;
    drain(): Promise<void>;
    close(): Promise<void>;
}
//# sourceMappingURL=bridge.d.ts.map
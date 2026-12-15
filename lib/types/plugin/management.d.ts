import type { Context } from '@deepseek-ai/cordis';
import { TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import type { Binding } from './index.js';
import type { TelegramRetryReason } from '../types.js';
declare module '@deepseek-ai/cordis' {
    interface Context {
        channelsController: ChannelsController;
    }
}
export type BindingErrorCode = 'activation-failed' | 'teardown-incomplete' | 'config-invalid' | 'workspace-missing' | 'preset-missing' | 'model-missing' | 'credential-missing' | 'session-mismatch';
export interface BindingStatus {
    id: string;
    phase: string;
    error?: string;
}
export interface BindingResource {
    close(): Promise<void>;
}
export declare class ActivationCleanupError extends Error {
    readonly resource: BindingResource;
    constructor(resource: BindingResource);
}
/** A specific, localizable reason why one binding could not activate. */
export declare class BindingActivationError extends Error {
    readonly code: Exclude<BindingErrorCode, 'teardown-incomplete'>;
    constructor(code: Exclude<BindingErrorCode, 'teardown-incomplete'>, message?: string, options?: ErrorOptions);
}
type Factory = (binding: Binding, signal: AbortSignal, state: (phase: string, retryReason?: TelegramRetryReason) => void) => Promise<BindingResource>;
type Logger = (message: string, details?: unknown) => void;
/** Transport activation only. Native DSH continues to own execution and sessions. */
export declare class ChannelManager {
    private readonly start;
    private readonly log;
    private desired;
    private live;
    private states;
    private listeners;
    private queue;
    private closed;
    private closing;
    private generation;
    private configError;
    constructor(start: Factory, log?: Logger);
    /** Observe config and lifecycle transitions; used by the settings stream and project grouping. */
    subscribe(listener: () => void): () => void;
    private changed;
    private setState;
    rejectConfiguration(): void;
    bindings(): Binding[];
    status(): {
        bindings: BindingStatus[];
        configError?: string;
    };
    update(bindings: Binding[]): Promise<void>;
    private reconcile;
    close(): Promise<void>;
}
/** Read-only status exported through the host's native Remote gateway. */
export declare class ChannelsController extends TypertRemoteService {
    private readonly manager;
    constructor(ctx: Context, manager: ChannelManager);
    status(): {
        bindings: BindingStatus[];
        configError?: string;
    };
    bindings(): Binding[];
    /** Local extension point for same-process consumers; not part of the remote wire. */
    subscribe(listener: () => void): () => void;
    /** Push lifecycle transitions instead of making the panel poll. */
    statusStream(signal: AbortSignal): AsyncIterable<{
        bindings: BindingStatus[];
        configError?: string;
    }>;
}
export {};
//# sourceMappingURL=management.d.ts.map
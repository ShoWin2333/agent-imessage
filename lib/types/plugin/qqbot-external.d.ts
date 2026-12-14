import type { Context } from '@deepseek-ai/cordis';
import type { ChannelBridge, BindingState } from './bridge.js';
import type { ChannelAdapter } from '../channels/types.js';
/** Non-QQ turns use the official proactive policy; receipts remain in the existing outbox. */
export declare function registerQQExternalTurns(ctx: Context, input: {
    state: () => BindingState;
    bridge: ChannelBridge;
    adapter: ChannelAdapter;
    policy: 'off' | 'c2c';
    signal: AbortSignal;
}): () => boolean;
//# sourceMappingURL=qqbot-external.d.ts.map
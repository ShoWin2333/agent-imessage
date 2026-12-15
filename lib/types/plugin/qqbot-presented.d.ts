import type { Context } from '@deepseek-ai/cordis';
import type { ChannelBridge, BindingState } from './bridge.js';
import type { ChannelAdapter } from '../channels/types.js';
import type { QQPresentationOptions } from './qqbot-presentation.js';
/** One present hook for channel, desktop and scheduled turns of the exact bound session. */
export declare function registerQQPresented(ctx: Context, input: {
    state: () => BindingState;
    bridge: ChannelBridge;
    adapter: ChannelAdapter;
    cwd: string;
    policy: 'off' | 'c2c';
    signal: AbortSignal;
    options: QQPresentationOptions;
}): () => boolean;
//# sourceMappingURL=qqbot-presented.d.ts.map
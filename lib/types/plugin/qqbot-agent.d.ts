import type { Context } from '@deepseek-ai/cordis';
import type { Agent } from '@deepseek-ai/dsh-agent';
import type { ToolDispatchExecution } from '@deepseek-ai/dsh-tools';
import type { InteractionScope } from './interaction-types.js';
import type { ChannelMediaArgs, MediaSendResult } from './media-tool.js';
import { type QQPresentationOptions } from './qqbot-presentation.js';
/** QQ-specific tools and display composition; native host keeps session lifecycle ownership. */
export declare function installQQAgent(ctx: Context, agent: Agent, input: {
    cwd: string;
    options: QQPresentationOptions;
    selection: () => {
        provider: string;
        model: string;
    } | undefined;
    scope: (agent: unknown, signal?: AbortSignal) => InteractionScope | undefined;
    notice: (text: string) => void;
    sendMedia: (args: ChannelMediaArgs, exec: Pick<ToolDispatchExecution, 'agent' | 'callId' | 'signal'>) => Promise<MediaSendResult>;
}): () => void;
//# sourceMappingURL=qqbot-agent.d.ts.map
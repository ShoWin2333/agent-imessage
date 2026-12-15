import type { Context } from '@deepseek-ai/cordis';
import type { Agent } from '@deepseek-ai/dsh-agent';
import type { ChannelMediaArgs } from './media-tool.js';
import type { InteractionScope } from './interaction-types.js';
import type { MediaHandler } from './media-delivery.js';
/** All explicit and presented-file uploads use the same approval/read/commit order. */
export declare function sendApprovedMedia(ctx: Context, input: {
    agent: Agent;
    cwd: string;
    args: ChannelMediaArgs;
    callId: string;
    scope: InteractionScope;
    deliver: MediaHandler;
    flush: () => Promise<void>;
    channelKind?: string | undefined;
}): Promise<import("./media-delivery.js").MediaDeliveryResult>;
//# sourceMappingURL=approved-media.d.ts.map
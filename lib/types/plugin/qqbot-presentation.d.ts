import type { Context } from '@deepseek-ai/cordis';
import type { Agent } from '@deepseek-ai/dsh-agent';
export interface QQPresentationOptions {
    showToolResults?: boolean;
    sendPresentedFiles?: boolean;
    maxFiles?: number;
}
/** Agent-scoped native events only; no directory scanning or arbitrary target selection. */
export declare function installQQPresentation(ctx: Context, agent: Agent, options: QQPresentationOptions, input: {
    current: () => boolean;
    notice: (text: string) => void;
}): () => void;
//# sourceMappingURL=qqbot-presentation.d.ts.map
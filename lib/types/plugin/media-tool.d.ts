import { type ToolRunContext } from '@deepseek-ai/dsh-tools';
export interface ChannelMediaArgs {
    path: string;
    kind: 'image' | 'file' | 'voice';
}
export interface MediaSendResult {
    delivery: 'sent' | 'uncertain';
    name: string;
    bytes: number;
    mode: 'image' | 'file' | 'voice';
    messageId?: string;
    reason?: string;
}
/** Factory only: the owner registers this on its channel agent, never globally. */
export declare function channelMediaTool(send: (args: ChannelMediaArgs, exec: ToolRunContext) => Promise<MediaSendResult>): import("@deepseek-ai/dsh-tools").ToolDefinition;
//# sourceMappingURL=media-tool.d.ts.map
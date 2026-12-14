import { type ToolRunContext } from '@deepseek-ai/dsh-tools';
import { type ImageBlock, type GenerateOptions, type StreamChunk } from '@deepseek-ai/dsh-llm';
import type { ChannelMediaArgs, MediaSendResult } from './media-tool.js';
import { type OutboundMediaReader } from '../media.js';
/** Official qqbot_send_file shape; destination and approval stay in Channels' existing capability. */
export declare function qqbotSendFileTool(send: (args: ChannelMediaArgs, exec: ToolRunContext) => Promise<MediaSendResult>): import("@deepseek-ai/dsh-tools").ToolDefinition;
export declare function qqbotDescribeImageTool(describe: (image: string, prompt: string, exec: ToolRunContext) => Promise<{
    text: string;
}>): import("@deepseek-ai/dsh-tools").ToolDefinition;
/** Adapted from Tencent dsh-qqbot vision-tool: saveImage -> image block -> host LLM -> BlockAssembler. */
export declare function describeQQImage(input: {
    image: string;
    prompt: string;
    cwd: string;
    reader: OutboundMediaReader;
    signal: AbortSignal;
    provider: string;
    model: string;
    attachments: {
        saveImage(input: {
            data: Uint8Array;
            mediaType: ImageBlock['attachment']['mediaType'];
            name: string;
        }): Promise<ImageBlock['attachment']>;
    };
    llm: {
        stream(options: GenerateOptions): AsyncIterable<StreamChunk>;
    };
}): Promise<{
    text: string;
}>;
//# sourceMappingURL=qqbot-tools.d.ts.map
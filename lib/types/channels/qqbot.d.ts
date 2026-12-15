import { QQBot } from '@tencent-connect/qqbot-nodejs';
import type { ChannelAdapter, ChannelMessage } from './types.js';
import { type ChannelLog } from '../shared/log.js';
import type { RuntimeView } from '../types.js';
export interface QQBotCredential {
    appId: string;
    appSecret: string;
    ownerUserId: string;
    streaming?: boolean;
    cwd: string;
}
/** QQ is a transport: native Sessions, receipt recovery and shared approval remain owned by Channels. */
export declare class QQBotAdapter implements ChannelAdapter {
    private readonly credential;
    private readonly receive;
    private readonly changed;
    private readonly create;
    private readonly log;
    state: RuntimeView;
    private controller;
    private run;
    private bot;
    private readonly limiter;
    private readonly streams;
    constructor(credential: QQBotCredential, receive: (message: ChannelMessage) => Promise<void>, changed: (state: RuntimeView) => void, create?: (options: ConstructorParameters<typeof QQBot>[0]) => QQBot, log?: ChannelLog);
    private publish;
    start(): Promise<void>;
    stop(): Promise<void>;
    private body;
    approvalMessage(): Promise<ChannelMessage>;
    scheduledMessage(id: string, text: string): Promise<ChannelMessage>;
    private message;
}
//# sourceMappingURL=qqbot.d.ts.map
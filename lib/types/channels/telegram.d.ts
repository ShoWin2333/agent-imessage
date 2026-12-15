import type { RouteState } from '../channels/state.js';
import type { RuntimeView } from '../types.js';
import type { ChannelAdapter, ChannelMessage } from './types.js';
import { TelegramApi } from './telegram-api.js';
export declare function splitTelegramText(text: string, limit?: number): string[];
export interface TelegramCredential {
    token: string;
    botId: string;
    ownerUserId: string;
}
/** One long-poll consumer per bot, accepting only the configured owner's private DM. */
export declare class TelegramAdapter implements ChannelAdapter {
    private readonly credential;
    private readonly store;
    private readonly onMessage;
    private readonly onState;
    private readonly api;
    state: RuntimeView;
    private controller;
    private task;
    private stopping;
    constructor(credential: TelegramCredential, store: {
        state: RouteState;
        save(): Promise<void>;
    }, onMessage: (message: ChannelMessage) => Promise<void>, onState: (state: RuntimeView) => void, api?: TelegramApi);
    private publish;
    start(): Promise<void>;
    stop(): Promise<void>;
    approvalMessage(): Promise<ChannelMessage>;
    scheduledMessage(id: string, text: string): Promise<ChannelMessage>;
    private message;
    private admit;
    private handleApprovalCallback;
    private run;
}
//# sourceMappingURL=telegram.d.ts.map
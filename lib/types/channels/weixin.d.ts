import type { WeixinCredential } from '../channels/state.js';
import type { RouteState } from '../channels/state.js';
import type { ChannelAdapter, ChannelMessage } from './types.js';
import type { RuntimeView } from '../types.js';
import { WeixinApi } from './weixin-api.js';
/** Match iLink's UTF-16 length bound without splitting emoji or combining sequences. */
export declare function splitWeixinText(text: string): string[];
/** One bound owner, one DM, one isolated router; tokens never leave this adapter. */
export declare class WeixinAdapter implements ChannelAdapter {
    private readonly credential;
    private readonly store;
    private readonly onMessage;
    private readonly onState;
    private readonly api;
    state: RuntimeView;
    private controller;
    private task;
    private stopping;
    constructor(credential: WeixinCredential, store: {
        state: RouteState;
        save(): Promise<void>;
    }, onMessage: (message: ChannelMessage) => Promise<void>, onState: (state: RuntimeView) => void, api?: WeixinApi);
    private publish;
    start(): Promise<void>;
    stop(): Promise<void>;
    approvalMessage(): Promise<ChannelMessage>;
    scheduledMessage(id: string, text: string): Promise<ChannelMessage>;
    private message;
    private run;
}
//# sourceMappingURL=weixin.d.ts.map
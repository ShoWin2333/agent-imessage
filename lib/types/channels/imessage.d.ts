import { type SpectrumConnectionFactory, type SpectrumConnectionConfig } from '../spectrum-runtime.js';
import type { ChannelAdapter, ChannelMessage } from './types.js';
import type { RuntimeView } from '../types.js';
export declare class IMessageAdapter implements ChannelAdapter {
    private readonly config;
    private readonly supervisor;
    constructor(config: SpectrumConnectionConfig, onMessage: (message: ChannelMessage) => Promise<void>, onState: (state: RuntimeView) => void, factory?: SpectrumConnectionFactory);
    approvalMessage(): Promise<ChannelMessage>;
    scheduledMessage(id: string, text: string): Promise<ChannelMessage>;
    get state(): RuntimeView;
    start(): Promise<void>;
    stop(): Promise<void>;
}
//# sourceMappingURL=imessage.d.ts.map
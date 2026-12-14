import { ChannelSupervisor, type ChannelSupervisorOptions } from './channels/supervisor.js';
import type { ChannelMessage } from './channels/types.js';
import type { OutboundMediaPayload } from './media.js';
/** Credentials required to discover and connect the project's hosted line. */
export interface SpectrumConnectionConfig {
    /** Photon project id. */
    projectId: string;
    /** Host-only Spectrum project secret. */
    projectSecret: string;
    /** Authorized originating E.164 number. */
    senderPhoneNumber: string;
    /** Assigned hosted recipient E.164 number. */
    assignedPhoneNumber: string;
}
export type SpectrumInboundMessage = ChannelMessage;
/** Running Spectrum connection behind an injectable adapter seam. */
export interface SpectrumConnection {
    /** Accepted inbound text-only messages. */
    scheduledMessage?(id: string, text: string): Promise<ChannelMessage>;
    messages: AsyncIterable<SpectrumInboundMessage>;
    /** Stop and release provider resources. */
    stop(): Promise<void>;
}
/** Injectable Spectrum connection factory. */
export type SpectrumConnectionFactory = (config: SpectrumConnectionConfig) => Promise<SpectrumConnection>;
/** Backwards-compatible public supervisor for existing iMessage consumers. */
export declare class SpectrumSupervisor extends ChannelSupervisor<SpectrumConnectionConfig> {
}
export type SpectrumSupervisorOptions = ChannelSupervisorOptions;
/** Build a production Spectrum 12.7 connection with hosted-line discovery. */
export declare const createSpectrumConnection: SpectrumConnectionFactory;
/** Pure inbound policy used by the production adapter and replay tests. */
export declare function acceptsInboundMessage(raw: {
    id?: unknown;
    platform?: unknown;
    direction?: unknown;
    content?: unknown;
    sender?: unknown;
    space?: unknown;
}, config: Pick<SpectrumConnectionConfig, 'senderPhoneNumber' | 'assignedPhoneNumber'>): raw is {
    id: string;
    platform: 'imessage';
    direction: 'inbound';
    content: {
        type: 'text';
        text: string;
    };
    sender: {
        id?: string;
        address?: string;
        service?: string;
    };
    space: {
        type: 'dm';
        phone: string;
    };
};
/** Map outbound file bytes to Spectrum's attachment builder (adapter-local). */
export declare function attachmentForOutbound(media: OutboundMediaPayload): import("@spectrum-ts/core").ContentBuilder;
/** Map outbound audio bytes to Spectrum's voice builder so the native audio flag is set. */
export declare function voiceForOutbound(media: OutboundMediaPayload): import("@spectrum-ts/core").ContentBuilder;
//# sourceMappingURL=spectrum-runtime.d.ts.map
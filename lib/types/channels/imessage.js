import { SpectrumSupervisor, createSpectrumConnection } from '../spectrum-runtime.js';
/** Spectrum attachments preserve image MIME metadata; native voice stays on its own path. */
function withImageTransport(message) {
    return { ...message,
        sendImage: async (media, signal) => {
            signal?.throwIfAborted();
            await (message.sendImage ? message.sendImage(media, signal) : message.sendFile(media, signal));
        },
        sendFile: async (media, signal) => { signal?.throwIfAborted(); await message.sendFile(media, signal); },
        sendVoice: async (media, signal) => { signal?.throwIfAborted(); await message.sendVoice(media, signal); },
    };
}
export class IMessageAdapter {
    config;
    supervisor;
    constructor(config, onMessage, onState, factory = createSpectrumConnection) {
        this.config = config;
        this.supervisor = new SpectrumSupervisor(factory, { reconnectMinMs: 1000, reconnectMaxMs: 60_000,
            onMessage: message => onMessage(withImageTransport(message)), onState });
    }
    approvalMessage() { return this.scheduledMessage('approval', ''); }
    async scheduledMessage(id, text) { return withImageTransport(await this.supervisor.scheduledMessage(id, text)); }
    get state() { return this.supervisor.state; }
    start() { return this.supervisor.restart(this.config); }
    stop() { return this.supervisor.stop(); }
}
//# sourceMappingURL=imessage.js.map
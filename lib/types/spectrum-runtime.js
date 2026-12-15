import { Spectrum, attachment, voice, } from '@spectrum-ts/core';
import { imessage } from '@spectrum-ts/imessage';
import { extname } from 'node:path';
import { ChannelSupervisor } from './channels/supervisor.js';
/** Recipient marker emitted by Spectrum 12.7 for project-scoped shared lines. */
const SPECTRUM_SHARED_PHONE = 'shared';
/** Backwards-compatible public supervisor for existing iMessage consumers. */
export class SpectrumSupervisor extends ChannelSupervisor {
}
/** Build a production Spectrum 12.7 connection with hosted-line discovery. */
export const createSpectrumConnection = async (config) => {
    // Spectrum 12.7.0's separately-published iMessage declaration loses its
    // PlatformDef constraint through an Omit. Keep that compatibility cast at
    // this single package boundary; runtime values follow the documented API.
    const provider = imessage.config();
    const app = await Spectrum({
        projectId: config.projectId,
        projectSecret: config.projectSecret,
        providers: [provider],
        telemetry: false,
        options: { logLevel: 'warn', flattenGroups: true },
    });
    return adaptSpectrum(app, config);
};
/** Pure inbound policy used by the production adapter and replay tests. */
export function acceptsInboundMessage(raw, config) {
    if (raw.platform !== 'imessage' || raw.direction !== 'inbound' || typeof raw.id !== 'string')
        return false;
    if (!raw.content || typeof raw.content !== 'object')
        return false;
    const content = raw.content;
    if (content['type'] !== 'text' || typeof content['text'] !== 'string')
        return false;
    if (!raw.sender || typeof raw.sender !== 'object')
        return false;
    const sender = raw.sender;
    const address = typeof sender['address'] === 'string'
        ? sender['address']
        : typeof sender['id'] === 'string' ? sender['id'] : undefined;
    if (address !== config.senderPhoneNumber)
        return false;
    if (sender['service'] !== undefined && sender['service'] !== 'iMessage')
        return false;
    if (!raw.space || typeof raw.space !== 'object')
        return false;
    const space = raw.space;
    if (space['type'] !== 'dm')
        return false;
    // Spectrum cannot expose the recipient on shared-token inbound records and
    // deliberately tags their project-scoped route as "shared". The exact sender
    // and service checks above remain mandatory; dedicated routes still require
    // the configured assigned number.
    const routedPhone = space['phone'];
    return routedPhone === config.assignedPhoneNumber || routedPhone === SPECTRUM_SHARED_PHONE;
}
function adaptSpectrum(app, config) {
    return {
        messages: mapMessages(app, config),
        scheduledMessage: async (id, text) => {
            // Same package declaration workaround as provider config, isolated at this boundary.
            const platform = imessage(app);
            const space = await platform.space.create(config.senderPhoneNumber, { phone: config.assignedPhoneNumber });
            if (space.type !== 'dm' || ![config.assignedPhoneNumber, SPECTRUM_SHARED_PHONE].includes(space.phone))
                throw new Error('Outbound scope mismatch');
            return { id, text, responding: callback => space.responding(callback), send: async (value) => { await space.send(value); },
                sendFile: async (media) => { await space.send(attachmentForOutbound(media)); }, sendVoice: async (media) => { await space.send(voiceForOutbound(media)); } };
        },
        stop: () => app.stop(),
    };
}
async function* mapMessages(app, config) {
    for await (const [space, message] of app.messages) {
        if (!acceptsInboundMessage(message, config))
            continue;
        yield {
            id: message.id,
            text: message.content.text,
            responding: callback => space.responding(callback),
            send: async (value) => {
                await space.send(value);
            },
            sendFile: async (media) => {
                await space.send(attachmentForOutbound(media));
            },
            sendVoice: async (media) => {
                await space.send(voiceForOutbound(media));
            },
        };
    }
}
/** Map outbound file bytes to Spectrum's attachment builder (adapter-local). */
export function attachmentForOutbound(media) {
    return attachment(media.bytes, { name: media.name, mimeType: media.mimeType });
}
/** Map outbound audio bytes to Spectrum's voice builder so the native audio flag is set. */
export function voiceForOutbound(media) {
    const extension = extname(media.name);
    const stem = extension.length > 0 ? media.name.slice(0, -extension.length) : media.name;
    // Spectrum converts non-M4A audio before upload but preserves this name.
    // Keep the uploaded extension consistent with the converted container so
    // Messages can read its duration and play it as a native voice message.
    return voice(media.bytes, { name: `${stem}.m4a`, mimeType: media.mimeType });
}
//# sourceMappingURL=spectrum-runtime.js.map
import { realpath } from 'node:fs/promises';
import { Config as NativeConfig } from './schema.js';
import { Context } from '@deepseek-ai/cordis';
import { BindingActivationError, ActivationCleanupError, ChannelManager, ChannelsController } from './management.js';
import { credentialRef } from '@deepseek-ai/dsh-credentials';
import { defineDomain, domainTable } from '@deepseek-ai/dsh-storage-domain';
import { z } from 'zod';
import { ChannelBridge } from './bridge.js';
import { bindingKey, legacyBindingKey, migrateBindingState, ownsSession, priorQQBindingKeys } from './identity.js';
import { wasLegacyMessage } from './legacy-checkpoint.js';
import { DshNativeHost } from './native.js';
import { registerSharedApprovals } from './shared-approvals.js';
import { channelStatusTool } from './tool.js';
import { pluginConfigSchema } from './config.js';
import { registerQQExternalTurns } from './qqbot-external.js';
import { QQBotSetupController } from './qqbot-setup.js';
import { registerQQPresented } from './qqbot-presented.js';
import { QQCommands } from './qqbot-commands.js';
import { sanitizeDetail, withDeadline } from '../shared/log.js';
export const name = 'dsh-channels';
export const inject = ['agents', 'llm', 'sessions', 'sessionPersistence', 'agentPresets', 'agentDefaultModel', 'permissionPresets', 'credentials', 'storageDomain', 'tools'];
export { bindingSchema, pluginConfigSchema } from './config.js';
export { bindingKey } from './identity.js';
// Native Settings owns revisions, persistence and volatile config publication.
export const Config = NativeConfig;
const mediaReceiptSchema = z.object({ callId: z.string(), name: z.string(), bytes: z.number().int().nonnegative(), mode: z.enum(['image', 'file', 'voice']), delivery: z.enum(['sending', 'sent', 'uncertain']) });
const receiptSchema = z.object({ media: z.array(mediaReceiptSchema).max(32).optional(), id: z.string(), inputId: z.string(), sessionId: z.string(), delivery: z.enum(['pending', 'sending', 'sent', 'uncertain']), result: z.object({ text: z.string(), reason: z.string(), suppressed: z.boolean().optional() }).optional() });
export const channelDomain = defineDomain({
    name: 'dsh_channels_v1', version: 1, tables: {
        bindings: domainTable(z.object({ scopeKey: z.string().regex(/^[a-f0-9]{64}$/).optional(), sessionId: z.string().optional(), receipts: z.array(receiptSchema), preferences: z.object({ model: z.object({ provider: z.string(), model: z.string() }).optional(), preset: z.string().optional() }).optional(), legacyIdentity: z.object({ key: z.string().regex(/^[a-f0-9]{64}$/), sessionIds: z.array(z.string()) }).optional() })),
        adapters: domainTable(z.object({ seen: z.array(z.string()), legacySeen: z.array(z.string()).max(1024).optional(), channelCursor: z.string().optional(), weixinContext: z.string().optional() })),
    }
});
/** Loading or saving disabled bindings never resolves credentials or starts consumers. */
export async function apply(ctx, config = {}) {
    const log = ctx.logger('dsh-channels');
    // Provider errors can embed content or credentials; log only identity and safe system codes.
    const report = (message, details) => { log.warn(message); if (details !== undefined)
        log.warn(sanitizeDetail(details)); };
    const channelLog = (event, detail) => report(event, detail);
    const read = () => pluginConfigSchema.parse({ bindings: config.bindings && 'get' in config.bindings ? config.bindings.get() : config.bindings ?? [], agents: config.agents && 'get' in config.agents ? config.agents.get() : config.agents ?? [] }).bindings;
    const initial = read();
    const domain = await ctx.storageDomain.open(channelDomain);
    let stopped = false;
    const manager = new ChannelManager(async (raw, signal, stateChanged) => {
        const ensureActive = () => { if (stopped || signal.aborted)
            throw new Error('Binding activation cancelled'); };
        const wait = async (promise) => {
            ensureActive();
            let abort;
            const cancelled = new Promise((_, reject) => { abort = () => reject(new Error('Binding activation cancelled')); signal.addEventListener('abort', abort, { once: true }); });
            try {
                return await Promise.race([promise, cancelled]);
            }
            finally {
                signal.removeEventListener('abort', abort);
            }
        };
        let cwd;
        try {
            cwd = await wait(realpath(raw.cwd));
        }
        catch (error) {
            if (signal.aborted)
                throw error;
            throw new BindingActivationError('workspace-missing', 'Channel workspace is not an existing directory', { cause: error });
        }
        const binding = { ...raw, cwd };
        ensureActive();
        try {
            ctx.permissionPresets.resolve(binding.permissionPreset);
        }
        catch (error) {
            throw new BindingActivationError('preset-missing', 'Permission preset is not configured in the host', { cause: error });
        }
        if (binding.model) {
            const models = await wait(ctx.llm.listModels(binding.model.provider)).catch(error => { throw new BindingActivationError('model-missing', 'Model provider is not available in the host catalog', { cause: error }); });
            const selected = models.find(m => m.id === binding.model.model);
            if (!selected)
                throw new BindingActivationError('model-missing', 'Model is not in the host catalog');
            if (binding.model.reasoningEffort) {
                const info = await wait(ctx.llm.resolveModelInfo(binding.model.provider, binding.model.model));
                if (!info.reasoning?.efforts.some(e => e.id === binding.model.reasoningEffort))
                    throw new BindingActivationError('model-missing', 'Reasoning effort is not in the host catalog');
            }
        }
        const key = bindingKey(binding), legacyKey = legacyBindingKey(binding), table = domain.table('bindings'), adapterTable = domain.table('adapters');
        // Keep original session IDs, granting only exact IDs from this binding's old row.
        if (binding.channel.kind === 'qqbot' && !table.get(key)) {
            // Prefer the currently configured full hash. Older history stays in its
            // original row; copy one routing account, never merge two transcripts.
            const sources = priorQQBindingKeys(binding).map(key => ({ key, row: table.get(key) }));
            const source = sources.find(source => source.row?.sessionId) ?? sources.find(source => source.row);
            if (source?.row) {
                await wait(table.put(key, { ...source.row, scopeKey: source.row.scopeKey ?? source.key }));
                if (!adapterTable.get(key)) {
                    const state = adapterTable.get(source.key);
                    if (state)
                        await wait(adapterTable.put(key, state));
                }
            }
        }
        else if (binding.channel.kind !== 'qqbot' && key !== legacyKey) {
            const current = table.get(key), migrated = migrateBindingState(binding, current, table.get(legacyKey));
            if (migrated && migrated !== current)
                await wait(table.put(key, migrated));
            if (!adapterTable.get(key)) {
                const previous = adapterTable.get(legacyKey);
                if (previous)
                    await wait(adapterTable.put(key, previous));
            }
        }
        if (!table.get(key))
            await wait(table.put(key, { receipts: [] }));
        const scopeKey = table.get(key)?.scopeKey ?? key;
        ensureActive();
        let adapter;
        // Shared conversations belong to the application, not this reloadable
        // transport plugin. Preserve the caller's service isolation labels while
        // using the root fiber as the factory transaction/lifecycle owner.
        const lifetime = ctx[Context.root].extend({ [Context.isolate]: ctx[Context.isolate] });
        const bridge = new ChannelBridge(new DshNativeHost(ctx, binding.cwd, binding.permissionPreset, scopeKey, binding.model, table.get(key)?.legacyIdentity, binding.channel.kind, lifetime, binding.channel.kind === 'qqbot' && binding.channel.visionProvider && binding.channel.visionModel ? { provider: binding.channel.visionProvider, model: binding.channel.visionModel } : undefined, binding.channel.kind === 'qqbot' ? binding.channel : {}), {
            read: () => table.get(key), write: value => table.put(key, value),
        }, binding.channel.kind === 'qqbot' ? new QQCommands(ctx, { binding: scopeKey, legacyIdentity: table.get(key)?.legacyIdentity, model: binding.model, options: binding.channel, lifetime }) : undefined, channelLog);
        bridge.setConnected(false);
        let unregisterExternal;
        let unregisterApprovals;
        let starting;
        let startSettled = false;
        let closing;
        const close = () => closing ??= (async () => {
            unregisterApprovals?.();
            unregisterExternal?.();
            bridge.setConnected(false);
            const acquired = adapter;
            const results = await Promise.allSettled([
                Promise.resolve().then(() => bridge.close()),
                (async () => {
                    if (!acquired)
                        return;
                    if (starting && !startSettled) {
                        // Stop immediately to interrupt startup, then fence resources acquired
                        // by a start implementation after that first stop has completed.
                        await Promise.allSettled([Promise.resolve().then(() => acquired.stop()), starting]);
                    }
                    await acquired.stop();
                })(),
            ]);
            if (results.some(result => result.status === 'rejected'))
                throw new Error('Channel cleanup incomplete');
        })();
        const abort = () => { void close().catch(() => { }); };
        signal.addEventListener('abort', abort, { once: true });
        try {
            const secret = await wait(ctx.credentials.resolve(credentialRef(binding.credentialRef)));
            ensureActive();
            if (!secret)
                throw new BindingActivationError('credential-missing', 'Channel credential reference is not configured');
            const stored = adapterTable.get(key);
            const legacySeen = new Set(stored?.legacySeen ?? []);
            const state = { seen: [...(stored?.seen ?? [])], ...(stored?.channelCursor === undefined ? {} : { channelCursor: stored.channelCursor }), ...(stored?.weixinContext === undefined ? {} : { weixinContext: stored.weixinContext }) };
            const store = { state, save: async () => { ensureActive(); await adapterTable.put(key, { seen: [...state.seen], legacySeen: [...legacySeen], ...(state.channelCursor === undefined ? {} : { channelCursor: state.channelCursor }), ...(state.weixinContext === undefined ? {} : { weixinContext: state.weixinContext }) }); } };
            let recovery;
            const recover = () => recovery ??= bridge.recover(id => adapter.scheduledMessage(id, '')).catch(error => { recovery = undefined; throw new BindingActivationError('activation-failed', 'Channel recovery incomplete', { cause: error }); });
            const receive = async (message) => { ensureActive(); if (wasLegacyMessage(legacySeen, message.id))
                return; await recover(); ensureActive(); await bridge.receive(message); };
            const onState = (state) => {
                if (state.phase !== 'listening')
                    recovery = undefined;
                bridge.setConnected(!signal.aborted && state.phase === 'listening');
                stateChanged(state.phase, state.phase === 'retrying' ? state.retryReason : undefined);
                if (state.phase === 'listening' && !signal.aborted)
                    void recover().catch(() => { });
            };
            const c = binding.channel;
            // Adapters load on demand: a Telegram-only deployment never imports Spectrum.
            if (c.kind === 'imessage') {
                const { IMessageAdapter } = await wait(import('../channels/imessage.js'));
                ensureActive();
                adapter = new IMessageAdapter({ ...c, projectSecret: secret.value }, receive, onState);
            }
            else if (c.kind === 'telegram') {
                const { TelegramAdapter } = await wait(import('../channels/telegram.js'));
                ensureActive();
                adapter = new TelegramAdapter({ ...c, token: secret.value }, store, receive, onState);
            }
            else if (c.kind === 'qqbot') {
                const { QQBotAdapter } = await wait(import('../channels/qqbot.js'));
                ensureActive();
                adapter = new QQBotAdapter({ ...c, appSecret: secret.value, cwd: binding.cwd }, receive, onState, undefined, channelLog);
                const releaseText = registerQQExternalTurns(ctx, { state: () => table.get(key), bridge, adapter, policy: c.externalTurns, signal });
                const releaseFiles = registerQQPresented(ctx, { state: () => table.get(key), bridge, adapter, cwd: binding.cwd, policy: c.externalTurns, signal, options: c });
                unregisterExternal = () => { releaseFiles(); releaseText(); };
            }
            else {
                const { WeixinAdapter } = await wait(import('../channels/weixin.js'));
                ensureActive();
                adapter = new WeixinAdapter({ accountId: c.accountId, token: secret.value, ...binding.weixin }, store, receive, onState);
            }
            const destination = adapter.approvalMessage?.bind(adapter);
            if (destination) {
                unregisterApprovals = registerSharedApprovals(ctx, ({ agent }) => {
                    const state = table.get(key);
                    return !!state && state.sessionId === agent.id && agent.session.id === agent.id
                        && agent.session.header.cwd === cwd && ctx.agents.get(agent.id) === agent
                        && ownsSession(agent.id, scopeKey, state.legacyIdentity);
                }, (scope, settled) => bridge.approveShared(scope, destination, settled));
            }
            starting = Promise.resolve().then(() => { ensureActive(); return adapter.start(); }).finally(() => { startSettled = true; });
            await wait(starting);
            ensureActive();
            return { close: async () => { signal.removeEventListener('abort', abort); await close(); } };
        }
        catch (error) {
            signal.removeEventListener('abort', abort);
            try {
                await withDeadline(close(), 15_000, 'channel activation cleanup');
            }
            catch {
                throw new ActivationCleanupError({ close });
            }
            if (signal.aborted)
                throw error;
            throw error instanceof BindingActivationError ? error : new BindingActivationError('activation-failed', 'Binding could not activate', { cause: error });
        }
    }, report);
    let closing;
    const close = () => closing ??= (async () => { stopped = true; await manager.close(); await domain.close(); })();
    ctx.effect(() => ctx.tools.register(channelStatusTool({
        status: () => manager.status(),
        enabled: () => new Set(manager.bindings().filter(binding => binding.enabled).map(binding => binding.id)),
    })));
    ctx.effect(() => close);
    ctx.plugin(QQBotSetupController);
    ctx.plugin(ChannelsController, manager);
    const settings = ctx.get('settings');
    if (settings)
        ctx.effect(() => settings.configure({ auto: false }));
    // The loader event is an optional accelerator; the value is always re-read from
    // the volatile config, so a Host that stops emitting it only loses immediacy.
    const reload = (event) => {
        try {
            const next = read();
            void manager.update(next).catch(error => channelLog(`${event}-failed`, error));
        }
        catch {
            manager.rejectConfiguration();
        }
    };
    ctx.on('loader/volatile-update', () => reload('config-update'));
    ctx.on('app-boot/config-reload', () => reload('config-reload'));
    await manager.update(initial);
}
//# sourceMappingURL=index.js.map
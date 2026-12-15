var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
import { realpath } from 'node:fs/promises';
import { Remote, TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import { bindingKey, ownedSessionIds } from './identity.js';
const DOMAIN = 'dsh_channels_v1';
/** Match the channel's durable key exactly, including canonical cwd, excluding activation. */
export function projectBindingKey(binding) { return bindingKey(binding); }
const projectTitle = (id) => /^(.+)-(?:imessage|telegram|weixin)(?:-|$)/.exec(id)?.[1]?.replace(/^./, c => c.toUpperCase());
/**
 * Independent metadata contribution: never opens histories, agents, transports or the
 * channel domain. Bindings come from the live Channel Manager, so a saved draft and the
 * runtime can never disagree about which sessions this plugin owns.
 */
export class ChannelProjectGroups {
    ctx;
    bindings;
    canonical;
    tail = Promise.resolve();
    generation = 0;
    closed = false;
    value = { projects: [], pending: [], errors: [] };
    constructor(ctx, bindings, canonical = realpath) {
        this.ctx = ctx;
        this.bindings = bindings;
        this.canonical = canonical;
    }
    status() { return structuredClone(this.value); }
    enabled() { return this.bindings().filter(binding => binding.enabled); }
    async sessionCreated(id) {
        if (this.closed || !/^channels-[a-f0-9]{64}-.+/.test(id))
            return;
        for (const binding of this.enabled()) {
            const key = await this.keyOf(binding), row = this.ctx.storageDomain.get(DOMAIN)?.table('bindings').get(key);
            if (id.startsWith(`channels-${key}-`) || ownedSessionIds(row, key).includes(id)) {
                await this.refresh();
                return;
            }
        }
    }
    refresh() {
        if (this.closed)
            return Promise.resolve();
        const generation = ++this.generation;
        const task = this.tail.then(() => this.reconcile(generation));
        this.tail = task.catch(() => { if (!this.closed)
            this.value = { ...this.value, pending: [], errors: [{ bindingId: '', code: 'project-groups-unavailable' }] }; });
        return this.tail;
    }
    active(generation) { return !this.closed && generation === this.generation; }
    async keyOf(binding) { return bindingKey({ ...binding, cwd: await this.canonical(binding.cwd) }); }
    async bindingCurrent(bindingId, key, generation) {
        if (!this.active(generation))
            return false;
        const binding = this.bindings().find(b => b.id === bindingId && b.enabled);
        return binding !== undefined && await this.keyOf(binding) === key;
    }
    async reconcile(generation) {
        if (!this.active(generation))
            return;
        const bindings = this.enabled();
        const domain = this.ctx.storageDomain.get(DOMAIN);
        if (!domain) {
            this.value = { projects: [], pending: bindings.map(b => b.id), errors: [] };
            return;
        }
        const result = { projects: [], pending: [], errors: [] };
        this.value = structuredClone(result);
        for (const binding of bindings) {
            if (!this.active(generation))
                return;
            result.pending.push(binding.id);
            this.value = structuredClone(result);
            try {
                const cwd = await this.canonical(binding.cwd), key = await this.keyOf(binding);
                if (!await this.bindingCurrent(binding.id, key, generation)) {
                    result.pending = result.pending.filter(id => id !== binding.id);
                    if (this.active(generation))
                        this.value = structuredClone(result);
                    continue;
                }
                const workspace = await this.ctx.workspaceRegistry.create(cwd, projectTitle(binding.id));
                if (!this.active(generation))
                    return;
                if (workspace.path !== cwd)
                    throw new Error('Workspace path mismatch');
                const candidates = ownedSessionIds(domain.table('bindings').get(key), key);
                for (const id of candidates) {
                    if (!this.active(generation))
                        return;
                    const snapshot = await this.ctx.sessionPersistence.stat(id);
                    if (!snapshot?.header.cwd)
                        continue;
                    if (await this.canonical(snapshot.header.cwd) !== cwd)
                        continue;
                    // Re-read the authoritative ownership account after every async header/path read.
                    if (!ownedSessionIds(domain.table('bindings').get(key), key).includes(id))
                        continue;
                    if (!await this.bindingCurrent(binding.id, key, generation))
                        continue;
                    if (!ownedSessionIds(domain.table('bindings').get(key), key).includes(id))
                        continue;
                    await workspace.attachSession(id);
                }
                if (await this.bindingCurrent(binding.id, key, generation)) {
                    const existing = result.projects.find(p => p.id === workspace.id);
                    if (existing)
                        existing.bindingIds.push(binding.id);
                    else
                        result.projects.push({ id: workspace.id, cwd: workspace.path, title: workspace.title, bindingIds: [binding.id] });
                }
            }
            catch {
                result.errors.push({ bindingId: binding.id, code: 'project-group-failed' });
            }
            result.pending = result.pending.filter(id => id !== binding.id);
            if (this.active(generation))
                this.value = structuredClone(result);
        }
    }
    async close() { this.closed = true; this.generation++; await this.tail; }
}
let ChannelProjectsController = (() => {
    let _classSuper = TypertRemoteService;
    let _instanceExtraInitializers = [];
    let _status_decorators;
    return class ChannelProjectsController extends _classSuper {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            _status_decorators = [Remote('status')];
            __esDecorate(this, null, _status_decorators, { kind: "method", name: "status", static: false, private: false, access: { has: obj => "status" in obj, get: obj => obj.status }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        groups = __runInitializers(this, _instanceExtraInitializers);
        constructor(ctx, groups) {
            super(ctx, 'channelProjectsController', { namespace: 'channelProjects' });
            this.groups = groups;
        }
        status() { return this.groups.status(); }
    };
})();
export { ChannelProjectsController };
export const name = 'dsh-channel-projects';
// The main controller publishes the live binding list; waiting for it also prevents
// this metadata contribution from racing the channel domain.
export const inject = ['storageDomain', 'sessionPersistence', 'workspaceRegistry', 'channelsController'];
export async function apply(ctx) {
    const controller = ctx.channelsController;
    const groups = new ChannelProjectGroups(ctx, () => controller.bindings());
    ctx.effect(() => () => groups.close());
    ctx.plugin(ChannelProjectsController, groups);
    ctx.on('session/created', session => { void groups.sessionCreated(session.id); }, { global: true });
    // Status transitions are frequent; only a binding-list change needs a metadata refresh.
    const signature = (bindings) => JSON.stringify(bindings.map(b => [b.id, b.enabled, b.cwd, b.channel, b.permissionPreset, b.model]));
    let seen = signature(controller.bindings());
    const release = controller.subscribe(() => {
        const next = signature(controller.bindings());
        if (next === seen)
            return;
        seen = next;
        void groups.refresh();
    });
    ctx.effect(() => release);
    ctx.on('domain/changed', change => { if (change.domain === DOMAIN && change.table === 'bindings')
        void groups.refresh(); }, { global: true });
    await groups.refresh();
}
//# sourceMappingURL=project-groups.js.map
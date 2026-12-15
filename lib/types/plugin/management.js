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
import { Remote, TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import { withDeadline } from '../shared/log.js';
export class ActivationCleanupError extends Error {
    resource;
    constructor(resource) {
        super('Binding cleanup incomplete');
        this.resource = resource;
    }
}
/** A specific, localizable reason why one binding could not activate. */
export class BindingActivationError extends Error {
    code;
    constructor(code, message, options) {
        super(message ?? code, options);
        this.code = code;
    }
}
const fingerprint = (binding) => JSON.stringify(binding);
/** Transport activation only. Native DSH continues to own execution and sessions. */
export class ChannelManager {
    start;
    log;
    desired = [];
    live = new Map();
    states = new Map();
    listeners = new Set();
    queue = Promise.resolve();
    closed = false;
    closing;
    generation = 0;
    configError;
    constructor(start, log = () => { }) {
        this.start = start;
        this.log = log;
    }
    /** Observe config and lifecycle transitions; used by the settings stream and project grouping. */
    subscribe(listener) {
        this.listeners.add(listener);
        return () => { this.listeners.delete(listener); };
    }
    changed() { for (const listener of this.listeners) {
        try {
            listener();
        }
        catch { /* observers must not break lifecycle */ }
    } }
    setState(status) { this.states.set(status.id, status); this.changed(); }
    rejectConfiguration() {
        this.configError = 'config-invalid';
        this.log('saved channel configuration is invalid; keeping the current consumers');
        this.changed();
    }
    bindings() { return structuredClone(this.desired); }
    status() {
        return { ...(this.configError ? { configError: this.configError } : {}), bindings: this.desired.map(b => ({ ...(this.states.get(b.id) ?? { id: b.id, phase: 'stopped' }) })) };
    }
    update(bindings) {
        if (this.closed)
            return Promise.reject(new Error('Channel manager is closed'));
        this.configError = undefined;
        this.desired = structuredClone(bindings);
        this.generation += 1;
        for (const [id, item] of this.live) {
            const next = bindings.find(b => b.id === id && b.enabled);
            if (!next || fingerprint(next) !== item.fingerprint)
                item.abort.abort();
        }
        this.changed();
        this.queue = this.queue.catch(() => { }).then(() => this.reconcile());
        return this.queue;
    }
    async reconcile() {
        if (this.closed)
            return;
        for (const [id, item] of this.live)
            if (item.abort.signal.aborted) {
                this.setState({ id, phase: 'stopping' });
                try {
                    if (item.resource)
                        await withDeadline(item.resource.close(), 15_000, 'channel close');
                }
                catch (error) {
                    this.log(`binding ${id} teardown failed; refusing to reconnect`, error);
                    this.setState({ id, phase: 'error', error: 'teardown-incomplete' });
                    // Never start a competing consumer after an uncertain teardown.
                    throw new Error('Channel teardown incomplete');
                }
                this.live.delete(id);
            }
        const generation = this.generation;
        for (const binding of this.desired) {
            if (this.closed || generation !== this.generation)
                return;
            if (!binding.enabled) {
                this.setState({ id: binding.id, phase: 'stopped' });
                continue;
            }
            if (this.live.has(binding.id))
                continue;
            const item = { fingerprint: fingerprint(binding), abort: new AbortController() };
            this.live.set(binding.id, item);
            this.setState({ id: binding.id, phase: 'starting' });
            try {
                const resource = await this.start(binding, item.abort.signal, (phase, retryReason) => {
                    if (!this.closed && !item.abort.signal.aborted && this.live.get(binding.id) === item)
                        this.setState({ id: binding.id, phase, ...(retryReason ? { error: retryReason } : {}) });
                });
                item.resource = resource;
                if (item.abort.signal.aborted || this.closed)
                    await withDeadline(resource.close(), 15_000, 'channel activation cleanup');
            }
            catch (error) {
                if (item.resource || error instanceof ActivationCleanupError) {
                    if (error instanceof ActivationCleanupError)
                        item.resource = error.resource;
                    item.abort.abort();
                    this.log(`binding ${binding.id} teardown failed after activation`, error);
                    this.setState({ id: binding.id, phase: 'error', error: 'teardown-incomplete' });
                    throw new Error('Channel teardown incomplete');
                }
                if (!item.abort.signal.aborted && !this.closed) {
                    const code = error instanceof BindingActivationError ? error.code : 'activation-failed';
                    this.log(`binding ${binding.id} failed to activate`, error);
                    this.setState({ id: binding.id, phase: 'error', error: code });
                }
                this.live.delete(binding.id);
            }
        }
    }
    close() {
        if (this.closing)
            return this.closing;
        this.closed = true;
        for (const item of this.live.values())
            item.abort.abort();
        // Include activation and its cleanup in the same unload deadline.
        this.closing = withDeadline((async () => {
            await this.queue.catch(() => { });
            const results = await Promise.allSettled([...this.live.values()].map(item => item.resource?.close()));
            if (results.some(r => r.status === 'rejected'))
                throw new Error('Channel teardown incomplete');
            this.live.clear();
            this.changed();
        })(), 15_000, 'channel teardown').catch(error => {
            this.log('channel teardown incomplete', error);
            throw error;
        });
        return this.closing;
    }
}
/** Read-only status exported through the host's native Remote gateway. */
let ChannelsController = (() => {
    let _classSuper = TypertRemoteService;
    let _instanceExtraInitializers = [];
    let _status_decorators;
    let _bindings_decorators;
    let _statusStream_decorators;
    return class ChannelsController extends _classSuper {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            _status_decorators = [Remote('status')];
            _bindings_decorators = [Remote('bindings')];
            _statusStream_decorators = [Remote({ mode: 'stream' })];
            __esDecorate(this, null, _status_decorators, { kind: "method", name: "status", static: false, private: false, access: { has: obj => "status" in obj, get: obj => obj.status }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _bindings_decorators, { kind: "method", name: "bindings", static: false, private: false, access: { has: obj => "bindings" in obj, get: obj => obj.bindings }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _statusStream_decorators, { kind: "method", name: "statusStream", static: false, private: false, access: { has: obj => "statusStream" in obj, get: obj => obj.statusStream }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        manager = __runInitializers(this, _instanceExtraInitializers);
        constructor(ctx, manager) {
            super(ctx, 'channelsController', { namespace: 'channels' });
            this.manager = manager;
        }
        status() { return this.manager.status(); }
        bindings() { return this.manager.bindings(); }
        /** Local extension point for same-process consumers; not part of the remote wire. */
        subscribe(listener) { return this.manager.subscribe(listener); }
        /** Push lifecycle transitions instead of making the panel poll. */
        async *statusStream(signal) {
            let previous;
            let dirty = true, disposed = false;
            let wake;
            // Capacity one: changes during a suspended yield retain the latest snapshot.
            const release = this.manager.subscribe(() => { dirty = true; wake?.(); });
            const stop = () => { if (disposed)
                return; disposed = true; release(); wake?.(); };
            signal.addEventListener('abort', stop, { once: true });
            try {
                while (!signal.aborted) {
                    dirty = false;
                    const value = this.manager.status();
                    const key = JSON.stringify(value);
                    if (key !== previous) {
                        previous = key;
                        yield value;
                    }
                    if (signal.aborted)
                        return;
                    if (!dirty)
                        await new Promise(resolve => { wake = resolve; });
                    wake = undefined;
                }
            }
            finally {
                signal.removeEventListener('abort', stop);
                stop();
            }
        }
    };
})();
export { ChannelsController };
//# sourceMappingURL=management.js.map
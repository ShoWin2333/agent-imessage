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
import { randomUUID } from 'node:crypto';
import { TypertRemoteService, Remote } from '@deepseek-ai/dsh-typert-protocol';
import { credentialRef } from '@deepseek-ai/dsh-credentials';
import { renderQrSvgDataUrl } from '../channels/qqbot-official/qr-svg.js';
import { CREDENTIAL_RE } from '../shared/rules.js';
import { QQBOT_VERSION } from '../shared/qqbot-version.js';
export class QQBotSetup {
    save;
    configured;
    connect;
    scans = new Map();
    constructor(save, configured, connect) {
        this.save = save;
        this.configured = configured;
        this.connect = connect;
    }
    async start(reference) {
        if (!CREDENTIAL_RE.test(reference) || await this.configured(reference))
            throw new Error('Choose an unused credential reference');
        // A settings panel owns one active scan; replacing it cancels the previous generation.
        await this.close();
        const id = randomUUID(), controller = new AbortController(), state = { id, phase: 'waiting' };
        const entry = { state, controller, expires: setTimeout(() => { void this.cancel(id); }, 5 * 60_000) };
        this.scans.set(id, entry);
        const current = () => this.scans.get(id) === entry && !controller.signal.aborted && entry.state.phase === 'waiting';
        const connect = this.connect ?? await import('@tencent-connect/qqbot-connector').then(module => module.startQrConnect, () => { throw new Error('QQ QR binding requires the optional @tencent-connect/qqbot-connector package'); });
        if (!current())
            return { ...entry.state };
        entry.stop = connect({
            onQrDisplayed: url => {
                if (!current())
                    return;
                // Official connector only returns its own HTTPS binding URL. Validate before exposing a clickable link.
                const parsed = new URL(url);
                if (parsed.protocol !== 'https:' || parsed.hostname !== 'q.qq.com') {
                    entry.state = { id, phase: 'failed' };
                    controller.abort();
                    return;
                }
                entry.state = { id, phase: 'waiting', url };
                void renderQrSvgDataUrl(url).then(qrSvg => { if (current())
                    entry.state = { ...entry.state, qrSvg }; }, () => { });
            },
            onSuccess: credentials => {
                if (!current())
                    return;
                const value = credentials[0];
                entry.state = { id, phase: 'saving' };
                entry.task = this.finish(entry, value, reference).catch(() => { entry.state = { id, phase: 'failed' }; });
            },
            onFailure: () => { if (current())
                entry.state = { id, phase: 'failed' }; },
        }, { source: 'messaging-channels', signal: controller.signal, displayQrCodeToConsole: false });
        return { ...entry.state };
    }
    async finish(entry, value, reference) {
        if (!value || !/^[1-9]\d{3,31}$/.test(value.appId) || !value.appSecret || !value.userOpenid || !/^[A-Za-z0-9_-]{8,128}$/.test(value.userOpenid))
            throw new Error('Incomplete QQ credentials');
        if (entry.controller.signal.aborted)
            return;
        await this.save(reference, value.appSecret);
        entry.state = { id: entry.state.id, phase: 'complete', appId: value.appId, ownerUserId: value.userOpenid, credentialRef: reference };
        clearTimeout(entry.expires);
    }
    status(id) { return { ...(this.scans.get(id)?.state ?? { id, phase: 'cancelled' }) }; }
    async cancel(id) { const entry = this.scans.get(id); if (!entry)
        return; entry.controller.abort(); entry.stop?.(); clearTimeout(entry.expires); await entry.task; if (entry.state.phase !== 'complete')
        entry.state = { id, phase: 'cancelled' }; }
    async close() { for (const id of this.scans.keys())
        await this.cancel(id); this.scans.clear(); }
}
let QQBotSetupController = (() => {
    let _classSuper = TypertRemoteService;
    let _instanceExtraInitializers = [];
    let _start_decorators;
    let _status_decorators;
    let _cancel_decorators;
    let _runtime_decorators;
    let _credentialStatus_decorators;
    let _saveCredential_decorators;
    return class QQBotSetupController extends _classSuper {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            _start_decorators = [Remote('start')];
            _status_decorators = [Remote('status')];
            _cancel_decorators = [Remote('cancel')];
            _runtime_decorators = [Remote('runtime')];
            _credentialStatus_decorators = [Remote('credentialStatus')];
            _saveCredential_decorators = [Remote('saveCredential')];
            __esDecorate(this, null, _start_decorators, { kind: "method", name: "start", static: false, private: false, access: { has: obj => "start" in obj, get: obj => obj.start }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _status_decorators, { kind: "method", name: "status", static: false, private: false, access: { has: obj => "status" in obj, get: obj => obj.status }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _cancel_decorators, { kind: "method", name: "cancel", static: false, private: false, access: { has: obj => "cancel" in obj, get: obj => obj.cancel }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _runtime_decorators, { kind: "method", name: "runtime", static: false, private: false, access: { has: obj => "runtime" in obj, get: obj => obj.runtime }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _credentialStatus_decorators, { kind: "method", name: "credentialStatus", static: false, private: false, access: { has: obj => "credentialStatus" in obj, get: obj => obj.credentialStatus }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _saveCredential_decorators, { kind: "method", name: "saveCredential", static: false, private: false, access: { has: obj => "saveCredential" in obj, get: obj => obj.saveCredential }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        static inject = ['credentials'];
        setup = __runInitializers(this, _instanceExtraInitializers);
        startedAt = new Date().toISOString();
        constructor(ctx) {
            super(ctx, 'qqBotSetupController', { namespace: 'qqBotSetup' });
            this.setup = new QQBotSetup((ref, value) => ctx.credentials.set(credentialRef(ref), value), async (ref) => (await ctx.credentials.describe(credentialRef(ref))).configured);
            ctx.effect(() => () => this.setup.close());
        }
        start(reference) { return this.setup.start(reference); }
        status(id) { return this.setup.status(id); }
        cancel(id) { return this.setup.cancel(id); }
        runtime() { return { version: QQBOT_VERSION, startedAt: this.startedAt }; }
        async credentialStatus(reference) {
            if (!CREDENTIAL_RE.test(reference))
                throw new Error('Invalid credential reference');
            const { configured, writable, source } = await this.ctx.credentials.describe(credentialRef(reference));
            return { configured, writable, ...(source ? { source } : {}) };
        }
        async saveCredential(reference, value) {
            if (!/^QQBOT_[A-Za-z0-9_]+$/.test(reference) || !CREDENTIAL_RE.test(reference) || !value.trim() || value.length > 4096)
                throw new Error('Invalid QQ credential');
            if ((await this.ctx.credentials.describe(credentialRef(reference))).configured)
                throw new Error('Choose an unused reference; existing credentials were kept');
            await this.ctx.credentials.set(credentialRef(reference), value);
        }
    };
})();
export { QQBotSetupController };
//# sourceMappingURL=qqbot-setup.js.map
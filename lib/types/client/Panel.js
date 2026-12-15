import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { bindingIssues, isChannelKind } from '../shared/rules.js';
import { agentGroupIssue, MAX_AGENTS, resolveAgentGroups } from '../shared/agents.js';
import { isPhase } from '../shared/phases.js';
import { QQBotSetup } from './QQBotSetup.js';
import { QQBotCredentials } from './QQBotCredentials.js';
import { styles } from './styles.js';
import { NS, fallbackTranslate } from './locale.js';
const labels = {
    imessage: 'kind.imessage', telegram: 'kind.telegram', weixin: 'kind.weixin', qqbot: 'kind.qqbot',
};
const channelFields = {
    imessage: [['projectId', 'field.projectId'], ['senderPhoneNumber', 'field.senderPhoneNumber'], ['assignedPhoneNumber', 'field.assignedPhoneNumber']],
    telegram: [['botId', 'field.botId'], ['ownerUserId', 'field.ownerUserId']],
    weixin: [['accountId', 'field.accountId']],
    qqbot: [['appId', 'field.qqAppId'], ['ownerUserId', 'field.qqOwner'], ['visionProvider', 'field.qqVisionProvider'], ['visionModel', 'field.qqVisionModel']],
};
export function translate(ctx) {
    const bound = ctx.locale?.bind(NS);
    return bound ?? fallbackTranslate;
}
const phaseKey = (phase) => `phase.${isPhase(phase) ? phase : 'unknown'}`;
export function phaseLabel(phase, enabled, t = fallbackTranslate) {
    return phase === undefined ? (enabled ? t('phase.pending') : t('phase.stopped')) : t(phaseKey(phase));
}
const statusTone = (phase) => phase === 'listening' ? 'is-ok' :
    phase === 'starting' || phase === 'retrying' || phase === 'stopping' ? 'is-warn' :
        phase === 'failed' || phase === 'error' ? 'is-error' : 'is-idle';
/** Keep long host identifiers out of the visual line; the full value stays in the tooltip. */
const shortId = (value) => value.length > 14 ? `${value.slice(0, 8)}…${value.slice(-4)}` : value;
function issueText(issue, t) {
    const field = issue.field ? `${t('punct.fieldOpen')}${t(`field.${issue.field}`)}${t('punct.fieldClose')}` : '';
    const body = `${t(`issue.${issue.code}`)}${field}`;
    return issue.bindingId ? `${issue.bindingId} · ${body}` : body;
}
/** Shared semantic rules; the Host runs the same function before activation. */
export function validateBindings(bindings, t = fallbackTranslate) {
    const issue = bindingIssues(bindings)[0];
    return issue === undefined ? undefined : issueText(issue, t);
}
export function ChannelPanel({ ctx, channelForm, view, presets }) {
    const [t, setT] = useState(() => translate(ctx));
    useEffect(() => {
        setT(() => translate(ctx));
        return ctx.locale?.subscribe(() => setT(() => translate(ctx)));
    }, [ctx]);
    if (view === 'summary')
        return t('summary');
    return _jsx(ChannelEditor, { ctx: ctx, form: channelForm, t: t, presets: presets });
}
const canonical = (value) => {
    if (Array.isArray(value))
        return value.map(canonical);
    if (!value || typeof value !== 'object')
        return value;
    // Native Settings materializes declarative defaults when it accepts a QQ row.
    // They do not represent a conflicting edit or a failed save.
    const object = 'kind' in value && value.kind === 'qqbot' ? { streaming: true, showToolResults: false, sendPresentedFiles: true, maxFiles: 4, externalTurns: 'c2c', ...value } : value;
    return Object.fromEntries(Object.entries(object).filter(([, v]) => v !== undefined).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => [k, canonical(v)]));
};
const same = (a, b) => JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));
function ChannelEditor({ ctx, form, t, presets }) {
    const snapshot = useSyncExternalStore(listener => form.subscribe(listener), () => form.getSnapshot(), () => form.getSnapshot());
    const persisted = snapshot.value?.bindings ?? [];
    const unsupported = persisted.some(b => !isChannelKind(b.channel.kind));
    const [edits, setEdits] = useState({}), [selectedId, setSelectedId] = useState(persisted[0]?.id ?? '');
    const [selectedAgentId, setSelectedAgentId] = useState(''), [newAgent, setNewAgent] = useState(null);
    const [removal, setRemoval] = useState(null);
    const [busy, setBusy] = useState(false), [notice, setNotice] = useState(''), [failure, setFailure] = useState(false);
    const [confirmation, setConfirmation] = useState(null);
    const [catalog, setCatalog] = useState(), [modelsError, setModelsError] = useState('');
    const [runtime, setRuntime] = useState([]), [statusError, setStatusError] = useState('');
    const [projects, setProjects] = useState([]);
    const confirmRef = useRef(null), confirmButton = useRef(null);
    const metadataIssue = agentGroupIssue(persisted, snapshot.value?.agents ?? []);
    const savedGroups = resolveAgentGroups(persisted, metadataIssue ? [] : snapshot.value?.agents);
    const groups = savedGroups.map(agent => ({ ...agent, bindingIds: [...agent.bindingIds, ...Object.values(edits).filter(e => !e.base && e.agentId === agent.id && !persisted.some(b => b.id === e.value.id)).map(e => e.value.id)] }));
    const baseRows = [...persisted, ...Object.values(edits).filter(e => e.base === undefined && savedGroups.some(g => g.id === e.agentId) && !persisted.some(b => b.id === e.value.id)).map(e => e.value)];
    const group = groups.find(g => g.id === selectedAgentId) ?? groups[0];
    const id = group?.bindingIds.includes(selectedId) ? selectedId : group?.bindingIds[0] ?? '';
    const current = persisted.find(b => b.id === id), edit = edits[id], binding = edit?.value ?? current;
    const writable = snapshot.writable && snapshot.status === 'ready' && snapshot.revision !== undefined && !metadataIssue;
    const dirty = Boolean(edit && !same(edit.value, edit.base)), conflict = Boolean(edit && !same(edit.base, current));
    const status = runtime.find(s => s.id === id), selected = binding?.model ? JSON.stringify([binding.model.provider, binding.model.model]) : '';
    const model = catalog?.groups.find(g => g.id === binding?.model?.provider)?.models.find(m => m.id === binding?.model?.model);
    const preset = presets?.options.find(option => option.value === binding?.permissionPreset);
    const presetListed = presets === undefined || preset !== undefined || !binding?.permissionPreset;
    // Host project membership is authoritative and may use a canonical path. Drafts and
    // the Agent default must not override the selected channel’s actual ownership.
    const project = current ? projects.find(p => p.bindingIds.includes(id)) : undefined;
    const statusMessage = (code) => { const text = t(`status.${code}`); return text === `status.${code}` ? code : text; };
    useEffect(() => {
        let live = true;
        let claim;
        const unavailable = () => { if (live)
            setModelsError(t('error.modelsUnavailable')); };
        const read = async (load) => {
            try {
                const result = await load();
                if (!live)
                    return;
                if (result.ok) {
                    setCatalog(result.value);
                    setModelsError('');
                }
                else
                    setModelsError(t('error.models'));
            }
            catch {
                unavailable();
            }
        };
        try {
            const session = ctx.remote.session;
            if (typeof session.modelCatalog === 'function') {
                const catalog = session.modelCatalog.bind(session);
                void read(catalog);
            }
            else {
                // 0.3 exposes the same host-owned catalog under the guarded models namespace.
                unavailable();
                claim = ctx.inject(['remote.models'], scoped => {
                    const models = scoped.remote.models;
                    if (models)
                        void read(() => models.catalog());
                    return () => { };
                });
                void Promise.resolve(claim).catch(unavailable);
            }
        }
        catch {
            unavailable();
        }
        return () => { live = false; if (claim)
            void claim.dispose().catch(() => { }); };
    }, [ctx, t]);
    // The current Host publishes lifecycle transitions through the native stream.
    useEffect(() => {
        let live = true;
        const controller = new AbortController();
        const loadProjects = async () => { const api = ctx.remote.channelProjects; if (!api)
            return; try {
            const result = await api.status();
            if (live && result.ok)
                setProjects(result.value.projects);
        }
        catch { /* keep the previous grouping */ } };
        const apply = (value) => { if (!live)
            return; setRuntime(value.bindings); setStatusError(value.configError ? statusMessage(value.configError) : ''); };
        void (async () => {
            const api = ctx.remote.channels;
            if (!api) {
                if (live)
                    setStatusError(t('error.statusUnavailable'));
                return;
            }
            try {
                for await (const frame of api.statusStream(controller.signal)) {
                    if (!live)
                        break;
                    apply(frame);
                    void loadProjects();
                }
            }
            catch {
                if (live)
                    setStatusError(t('error.statusFailed'));
            }
        })();
        return () => { live = false; controller.abort(); };
    }, [ctx, t]);
    useEffect(() => {
        if (!confirmation && !removal)
            return;
        const previous = document.activeElement;
        confirmButton.current?.focus();
        const keyboard = (event) => {
            if (event.key === 'Escape') {
                setConfirmation(null);
                setRemoval(null);
            }
            if (event.key === 'Tab') {
                const buttons = confirmRef.current?.querySelectorAll('button:not(:disabled)');
                const first = buttons?.[0], last = buttons?.[buttons.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last?.focus();
                }
                else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first?.focus();
                }
            }
        };
        window.addEventListener('keydown', keyboard);
        return () => { window.removeEventListener('keydown', keyboard); previous?.isConnected && previous.focus(); };
    }, [confirmation, removal]);
    const update = (change) => { if (!binding)
        return; const target = id, original = current; setEdits(previous => { const before = previous[target] ?? { value: structuredClone(binding), ...(original ? { base: structuredClone(original) } : {}) }, next = { ...before, value: change(before.value) }; return { ...previous, [target]: next }; }); setConfirmation(null); setRemoval(null); };
    const discard = () => { setEdits(previous => { const next = { ...previous }; delete next[id]; return next; }); setConfirmation(null); setNotice(t('notice.restored')); setFailure(false); };
    const fail = (text) => { setNotice(text); setFailure(true); };
    const write = async (latest, rows, agents) => {
        if (!latest.writable || latest.revision === undefined || latest.status !== 'ready') {
            fail(t('error.notWritable'));
            return false;
        }
        const invalid = validateBindings(rows, t), agentIssue = agentGroupIssue(rows, agents);
        if (invalid || agentIssue) {
            fail(invalid ?? t(`issue.${agentIssue}`));
            return false;
        }
        setBusy(true);
        setNotice('');
        setFailure(false);
        try {
            const accepted = await form.mutate([{ op: 'set', path: ['bindings'], value: rows }, { op: 'set', path: ['agents'], value: agents }], latest.revision);
            if (!accepted) {
                fail(t('error.rejected'));
                return false;
            }
            const acknowledged = form.getSnapshot().value;
            if (!same(acknowledged?.bindings ?? [], rows) || !same(acknowledged?.agents ?? [], agents)) {
                fail(t('error.mismatch'));
                return false;
            }
            return true;
        }
        catch {
            fail(t('error.saveFailed'));
            return false;
        }
        finally {
            setBusy(false);
        }
    };
    const commit = async (target, value, expected, requiresDraft = false) => {
        const latest = form.getSnapshot(), rows = latest.value?.bindings ?? [], actual = rows.find(b => b.id === target);
        if (requiresDraft && !same(edits[target]?.value ?? actual, value)) {
            fail(t('notice.draftUpdated'));
            setConfirmation(null);
            return;
        }
        if (!same(actual, expected)) {
            fail(t('error.stale'));
            setConfirmation(null);
            return;
        }
        const agents = resolveAgentGroups(rows, latest.value?.agents);
        if (!actual) {
            const agent = agents.find(g => g.id === edits[target]?.agentId);
            if (!agent) {
                fail(t('error.agentStale'));
                return;
            }
            agent.bindingIds.push(target);
        }
        const next = actual ? rows.map(b => b.id === target ? value : b) : [...rows, value];
        setConfirmation(null);
        if (await write(latest, next, agents)) {
            setEdits(previous => { const result = { ...previous }; delete result[target]; return result; });
            setNotice(t('notice.saved'));
        }
    };
    const createAgent = async () => {
        if (!newAgent)
            return;
        const latest = form.getSnapshot(), rows = latest.value?.bindings ?? [], agents = resolveAgentGroups(rows, latest.value?.agents);
        const agent = { id: `agent-${crypto.randomUUID()}`, name: newAgent.name.trim(), cwd: newAgent.cwd, bindingIds: [] };
        if (await write(latest, rows, [...agents, agent])) {
            setSelectedAgentId(agent.id);
            setSelectedId('');
            setNewAgent(null);
            setNotice(t('notice.agentSaved'));
        }
    };
    const requestRemoval = (kind) => {
        if (!group)
            return;
        const agent = savedGroups.find(g => g.id === group.id);
        const ids = kind === 'agent' ? group.bindingIds : [id];
        setConfirmation(null);
        setRemoval({ kind, agent: structuredClone(agent), rows: structuredClone(persisted.filter(b => ids.includes(b.id))), draftIds: ids.filter(key => edits[key] !== undefined), label: kind === 'agent' ? group.name : `${group.name} / ${binding ? t(labels[binding.channel.kind]) : id}` });
    };
    const remove = async () => {
        if (!removal)
            return;
        const latest = form.getSnapshot(), rows = latest.value?.bindings ?? [], agents = resolveAgentGroups(rows, latest.value?.agents);
        const agent = agents.find(g => g.id === removal.agent.id);
        const confirmedIds = new Set(removal.rows.map(row => row.id));
        // A local-only draft may have become a saved channel in another Agent since
        // confirmation. It was never confirmed for Host removal: require a fresh review.
        const savedDraft = removal.draftIds.some(key => !confirmedIds.has(key) && rows.some(row => row.id === key));
        if (savedDraft || !same(agent, removal.agent) || removal.rows.some(row => !same(rows.find(b => b.id === row.id), row))) {
            setRemoval(null);
            fail(t('error.agentStale'));
            return;
        }
        const nextAgents = removal.kind === 'agent' ? agents.filter(g => g.id !== removal.agent.id) : agents.map(g => ({ ...g, bindingIds: g.bindingIds.filter(key => !confirmedIds.has(key)) }));
        // Only explicitly confirmed saved rows affect Host configuration. Draft ids
        // participate solely in local cleanup, after the revision-checked save succeeds.
        if (await write(latest, rows.filter(b => !confirmedIds.has(b.id)), nextAgents)) {
            const localIds = new Set([...confirmedIds, ...removal.draftIds]);
            setEdits(previous => Object.fromEntries(Object.entries(previous).filter(([key]) => !localIds.has(key))));
            setRemoval(null);
            setSelectedId('');
            setNotice(t('notice.removed'));
        }
    };
    const requestSave = () => { if (!binding)
        return; const invalid = validateBindings([binding], t); if (invalid) {
        fail(invalid);
        return;
    } if (conflict) {
        fail(t('error.stale'));
        return;
    } if (current?.enabled && !same(binding, current)) {
        setConfirmation({ id, value: structuredClone(binding), expected: structuredClone(current) });
        return;
    } void commit(id, structuredClone(binding), edit?.base); };
    const choose = async () => { const target = id, original = current; setConfirmation(null); try {
        const path = await ctx.uiWorkspace.pickDirectory();
        if (path !== null) {
            setConfirmation(null);
            setEdits(previous => { const row = previous[target]?.value ?? original; if (!row)
                return previous; const before = previous[target] ?? { value: row, ...(original ? { base: structuredClone(original) } : {}) }; return { ...previous, [target]: { ...before, value: { ...before.value, cwd: path } } }; });
        }
    }
    catch {
        fail(t('error.pickFailed'));
    } };
    const add = (kind) => {
        if (!group)
            return;
        const key = `${kind}-${crypto.randomUUID().slice(0, 8)}`, value = { id: key, enabled: false, cwd: group.cwd, credentialRef: '', permissionPreset: current?.permissionPreset ?? '', channel: { id: key, kind }, ...(kind === 'weixin' ? { weixin: { ownerUserId: '', baseUrl: '' } } : {}) };
        setEdits(previous => ({ ...previous, [key]: { value, agentId: group.id } }));
        setSelectedAgentId(group.id);
        setSelectedId(key);
        setNotice(t('notice.newDraft'));
    };
    const chooseAgentDirectory = async () => { try {
        const path = await ctx.uiWorkspace.pickDirectory();
        if (path !== null)
            setNewAgent(previous => previous ? { ...previous, cwd: path } : previous);
    }
    catch {
        fail(t('error.pickFailed'));
    } };
    if (unsupported)
        return _jsxs("section", { className: "dsh-channel-panel", children: [_jsx("style", { children: styles }), _jsx("h2", { children: t('heading') }), _jsx("p", { role: "alert", className: "dsh-channel-notice dsh-channel-error", children: t('issue.channel-kind') }), _jsx("p", { className: "dsh-channel-muted", children: t('config.unsupported') })] });
    return _jsxs("section", { className: "dsh-channel-panel", children: [_jsx("style", { children: styles }), _jsx("h2", { children: t('heading') }), _jsx("p", { className: "dsh-channel-muted", children: t('intro') }), _jsx("div", { className: "dsh-channel-toolbar", children: _jsx("button", { className: "dsh-channel-add", disabled: busy || !writable || groups.length >= MAX_AGENTS, onClick: () => setNewAgent({ name: '', cwd: '' }), children: t('action.addAgent') }) }), newAgent && _jsx("form", { className: "dsh-channel-card", "aria-label": t('agent.create'), onSubmit: event => { event.preventDefault(); void createAgent(); }, children: _jsxs("fieldset", { disabled: busy, style: { border: 0, padding: 0, margin: 0 }, children: [_jsxs("div", { className: "dsh-channel-grid", children: [_jsx(Field, { label: t('agent.name'), value: newAgent.name, set: name => setNewAgent(previous => previous ? { ...previous, name } : previous) }), _jsxs("label", { className: "dsh-channel-field", children: [t('agent.cwd'), _jsxs("div", { className: "dsh-channel-path", children: [_jsx("input", { "aria-label": t('agent.cwd'), value: newAgent.cwd, onChange: event => { const cwd = event.target.value; setNewAgent(previous => previous ? { ...previous, cwd } : previous); } }), _jsx("button", { type: "button", onClick: () => void chooseAgentDirectory(), children: t('action.choose') })] })] })] }), _jsx("p", { className: "dsh-channel-muted", children: t('agent.hint') }), _jsxs("div", { className: "dsh-channel-actions", children: [_jsx("button", { type: "button", onClick: () => setNewAgent(null), children: t('action.cancel') }), _jsx("button", { className: "dsh-channel-primary", disabled: !writable, children: t('action.createAgent') })] })] }) }), _jsxs("div", { className: "dsh-agent-layout", children: [_jsx("nav", { className: "dsh-agent-tabs", "aria-label": t('agentGroups'), children: groups.map(g => _jsxs("button", { "aria-pressed": g.id === group?.id, onClick: () => { setSelectedAgentId(g.id); setSelectedId(g.bindingIds[0] ?? ''); setConfirmation(null); setRemoval(null); setNotice(''); }, children: [_jsx("strong", { children: g.name }), _jsxs("span", { children: [g.bindingIds.length, " ", t('channelsUnit')] })] }, g.id)) }), _jsxs("div", { className: "dsh-agent-detail", children: [group && _jsxs("header", { className: "dsh-agent-header", children: [_jsxs("div", { className: "dsh-channel-heading", children: [_jsx("h3", { children: group.name }), _jsx("button", { className: "dsh-channel-danger", disabled: busy || !writable, onClick: () => requestRemoval('agent'), children: t('action.removeAgent') })] }), _jsxs("p", { className: "dsh-channel-path-text", children: [t('agent.cwd'), t('punct.colon'), group.cwd || t('project.none')] }), _jsx("p", { className: "dsh-channel-muted", children: t('agent.cwdHint') }), _jsx("p", { className: "dsh-channel-muted", children: t('model.inheritHint') })] }), _jsxs("div", { className: "dsh-channel-toolbar", children: [_jsx("div", { className: "dsh-channel-actions", children: Object.entries(labels).map(([kind, key]) => _jsxs("button", { className: "dsh-channel-add", disabled: busy || baseRows.length >= 32 || !writable || !group, onClick: () => add(kind), children: ["\uFF0B ", t(key)] }, kind)) }), _jsxs("span", { className: "dsh-channel-muted", children: [t('channels.saved'), " ", persisted.length, " ", t('channelsUnit'), baseRows.length > persisted.length ? ` · ${baseRows.length - persisted.length} ${t('channels.drafts')}` : ''] })] }), snapshot.status !== 'ready' && _jsx("p", { className: "dsh-channel-notice", children: snapshot.value ? t('syncing') : t('reading') }), notice && _jsx("p", { role: failure ? 'alert' : 'status', className: `dsh-channel-notice ${failure ? 'dsh-channel-error' : ''}`, children: notice }), metadataIssue && _jsx("p", { role: "alert", className: "dsh-channel-notice dsh-channel-error", children: t(`issue.${metadataIssue}`) }), statusError && _jsx("p", { className: "dsh-channel-muted", children: statusError }), !group && _jsx("p", { className: "dsh-channel-muted", children: t('agent.empty') }), !binding && group && _jsxs("div", { className: "dsh-channel-card", children: [_jsx("h3", { children: t('noBinding.title') }), _jsx("p", { className: "dsh-channel-muted", children: t('noBinding.body') })] }), group && _jsx("nav", { className: "dsh-channel-tabs", "aria-label": t('agentChannels'), children: group.bindingIds.map(key => { const b = baseRows.find(v => v.id === key); return _jsxs("button", { "aria-pressed": key === id, onClick: () => { setSelectedId(key); setConfirmation(null); setRemoval(null); setNotice(''); }, children: [t(labels[b.channel.kind]), edits[key] && !same(edits[key].value, edits[key].base) ? t('notice.unsaved') : ''] }, key); }) }), binding && _jsxs("article", { className: "dsh-channel-card", children: [_jsxs("div", { className: "dsh-channel-heading", children: [_jsxs("h3", { children: [t(labels[binding.channel.kind]), " ", _jsx("span", { className: `dsh-channel-badge dsh-channel-status ${statusTone(status?.phase)}`, children: phaseLabel(status?.phase, current?.enabled ?? false, t) })] }), _jsx("button", { disabled: busy || dirty || !current || !writable, onClick: () => current && void commit(id, { ...current, enabled: !current.enabled }, current), children: current?.enabled ? t('action.stop') : t('action.start') })] }), _jsxs("p", { className: "dsh-channel-muted", children: [current?.enabled ? t('notice.running') : t('notice.stopped'), " ", t('notice.identity')] }), _jsx("p", { className: "dsh-channel-muted", title: project ? `${project.id} · ${project.cwd}` : undefined, children: project ? `${t('project.owned')}${project.title} · ${shortId(project.id)}` : t('project.pending') }), conflict && _jsx("p", { role: "alert", className: "dsh-channel-notice dsh-channel-error", children: t('notice.conflict') }), status?.error && _jsx("p", { role: "alert", className: "dsh-channel-notice dsh-channel-error", children: statusMessage(status.error) }), binding.channel.kind === 'qqbot' ? _jsx(QQBotSetup, { ctx: ctx, t: t, disabled: busy || !writable || !!current?.enabled, onBound: value => update(b => ({ ...b, credentialRef: value.credentialRef, channel: { ...b.channel, appId: value.appId, ownerUserId: value.ownerUserId } })) }) : null, binding.channel.kind === 'qqbot' ? _jsx(QQBotCredentials, { ctx: ctx, t: t, reference: binding.credentialRef, disabled: busy || !writable || !!current?.enabled, onSaved: credentialRef => update(b => ({ ...b, credentialRef })) }) : null, _jsxs("fieldset", { disabled: busy || !writable, style: { border: 0, padding: 0, margin: 0 }, children: [_jsxs("div", { className: "dsh-channel-stack", children: [_jsxs("label", { className: "dsh-channel-field", children: [t('model.label'), _jsxs("select", { value: selected, onChange: e => { const value = e.target.value; update(b => { const { model: _, ...rest } = b; return value ? { ...rest, model: { provider: JSON.parse(value)[0], model: JSON.parse(value)[1] } } : rest; }); }, children: [_jsxs("option", { value: "", children: [t('model.inherit'), catalog ? ` · ${catalog.default.model}` : ''] }), binding.model && !catalog?.groups.some(g => g.id === binding.model?.provider && g.models.some(m => m.id === binding.model?.model)) && _jsxs("option", { value: selected, children: [t('model.current'), " \u00B7 ", binding.model.provider, "/", binding.model.model, t('model.unknown')] }), catalog?.groups.map(g => _jsx("optgroup", { label: g.name, children: g.models.map(m => _jsx("option", { value: JSON.stringify([g.id, m.id]), children: m.name }, m.id)) }, g.id))] })] }), model?.reasoning && _jsxs("label", { className: "dsh-channel-field", children: [t('model.reasoning'), _jsxs("select", { value: binding.model?.reasoningEffort ?? '', onChange: e => { const value = e.target.value; update(b => { if (!b.model)
                                                                    return b; const { reasoningEffort: _, ...selection } = b.model; return { ...b, model: { ...selection, ...(value ? { reasoningEffort: value } : {}) } }; }); }, children: [_jsx("option", { value: "", children: t('model.default') }), model.reasoning.efforts.map(e => _jsx("option", { value: e.id, children: e.name }, e.id))] })] })] }), _jsx("p", { className: "dsh-channel-muted", children: t('model.note') }), binding.channel.kind === 'qqbot' ? _jsxs("details", { children: [_jsx("summary", { children: t('qq.options') }), _jsxs("div", { className: "dsh-channel-options", children: [['streaming', 'showToolResults', 'sendPresentedFiles'].map(key => _jsxs("label", { className: "dsh-channel-option", children: [_jsx("input", { type: "checkbox", checked: binding.channel[key] === undefined ? key !== 'showToolResults' : !!binding.channel[key], onChange: e => { const checked = e.target.checked; update(b => ({ ...b, channel: { ...b.channel, [key]: checked } })); } }), _jsx("span", { children: t(`qq.option.${key}`) })] }, key)), _jsxs("label", { className: "dsh-channel-option", children: [_jsx("input", { type: "checkbox", checked: binding.channel.externalTurns !== 'off', onChange: e => { const value = e.target.checked ? 'c2c' : 'off'; update(b => ({ ...b, channel: { ...b.channel, externalTurns: value } })); } }), _jsx("span", { children: t('qq.option.externalTurns') })] }), _jsxs("label", { className: "dsh-channel-inline", children: [_jsx("span", { children: t('qq.maxFiles') }), _jsx("input", { type: "number", min: 1, max: 32, value: Number(binding.channel.maxFiles ?? 4), onChange: e => { const value = e.target.valueAsNumber; if (Number.isInteger(value))
                                                                            update(b => ({ ...b, channel: { ...b.channel, maxFiles: value } })); } })] })] }), _jsx("p", { className: "dsh-channel-muted", children: t('qq.deliveryHint') })] }) : null, _jsxs("details", { children: [_jsx("summary", { children: t('details.label') }), _jsxs("div", { className: "dsh-channel-grid", children: [_jsxs("label", { className: "dsh-channel-field", children: [t('field.bindingId'), _jsx("input", { value: binding.id, readOnly: true })] }), _jsx(Field, { label: t('field.credential'), value: binding.credentialRef, set: value => update(b => ({ ...b, credentialRef: value })) }), _jsxs("label", { className: "dsh-channel-field dsh-channel-wide", children: [t('field.cwd'), _jsxs("div", { className: "dsh-channel-path", children: [_jsx("input", { "aria-label": t('field.cwd'), value: binding.cwd, placeholder: t('field.cwdPlaceholder'), onChange: e => { const value = e.target.value; update(b => ({ ...b, cwd: value })); } }), _jsx("button", { onClick: () => void choose(), children: t('action.choose') })] })] }), _jsx("p", { className: "dsh-channel-muted dsh-channel-wide", children: t('field.cwdHint') }), presets ? _jsxs("label", { className: "dsh-channel-field", children: [t('field.permission'), _jsxs("select", { value: binding.permissionPreset, disabled: busy || !writable, onChange: e => update(b => ({ ...b, permissionPreset: e.target.value })), children: [_jsx("option", { value: "", children: t('permission.choose') }), !presetListed ? _jsxs("option", { value: binding.permissionPreset, children: [binding.permissionPreset, t('permission.unknown')] }) : null, presets.options.map(option => _jsx("option", { value: option.value, children: option.name }, option.value))] }), preset?.description ? _jsx("span", { className: "dsh-channel-muted", children: preset.description }) : null] }) : _jsx(Field, { label: t('field.permission'), value: binding.permissionPreset, set: value => update(b => ({ ...b, permissionPreset: value })) }), channelFields[binding.channel.kind].map(([field, key]) => _jsx(Field, { label: t(key), value: String(binding.channel[field] ?? ''), set: value => update(b => { const channel = { ...b.channel }; if (b.channel.kind === 'qqbot' && ['visionProvider', 'visionModel'].includes(field) && !value.trim())
                                                                    delete channel[field];
                                                                else
                                                                    channel[field] = value; return { ...b, channel }; }) }, field)), binding.channel.kind === 'weixin' && _jsxs(_Fragment, { children: [_jsx(Field, { label: t('field.weixinOwner'), value: binding.weixin?.ownerUserId ?? '', set: value => update(b => ({ ...b, weixin: { ownerUserId: value, baseUrl: b.weixin?.baseUrl ?? '' } })) }), _jsx(Field, { label: t('field.weixinBase'), value: binding.weixin?.baseUrl ?? '', set: value => update(b => ({ ...b, weixin: { ownerUserId: b.weixin?.ownerUserId ?? '', baseUrl: value } })) })] })] })] })] }), confirmation?.id === id && _jsxs("div", { ref: confirmRef, role: "dialog", "aria-modal": "true", "aria-label": t('dialog.apply'), className: "dsh-channel-notice", onKeyDown: event => { if (event.key === 'Escape')
                                            setConfirmation(null); }, children: [_jsxs("strong", { children: [t('confirm.title'), " ", group?.name, " / ", t(labels[binding.channel.kind]), t('punct.question')] }), _jsx("p", { children: t('confirm.body') }), _jsxs("div", { className: "dsh-channel-actions", children: [_jsx("button", { className: "dsh-channel-ghost", onClick: () => setConfirmation(null), children: t('action.continue') }), _jsx("button", { ref: confirmButton, className: "dsh-channel-primary", disabled: busy, onClick: () => void commit(confirmation.id, confirmation.value, confirmation.expected, true), children: t('action.apply') })] })] }), _jsxs("div", { className: "dsh-channel-footer", children: [_jsx("span", { className: "dsh-channel-muted", children: dirty ? t('notice.dirty') : t('notice.clean') }), _jsxs("div", { className: "dsh-channel-actions", children: [_jsx("button", { className: "dsh-channel-danger", disabled: busy || !writable, onClick: () => requestRemoval('channel'), children: t('action.removeChannel') }), _jsx("button", { className: "dsh-channel-ghost", disabled: busy || !dirty, onClick: discard, children: t('action.discard') }), _jsx("button", { className: "dsh-channel-primary", disabled: busy || !dirty || !writable, onClick: requestSave, children: busy ? t('action.saving') : t('action.save') })] })] })] }, id), removal && _jsx("div", { className: "dsh-channel-modal", children: _jsxs("div", { ref: confirmRef, role: "dialog", "aria-modal": "true", "aria-label": t('dialog.remove'), className: "dsh-channel-notice", children: [_jsxs("strong", { children: [t('remove.title'), " ", removal.label] }), _jsx("p", { children: t('remove.body') }), _jsx("p", { children: t('remove.channels') }), _jsx("ul", { children: removal.rows.length ? removal.rows.map(row => _jsxs("li", { children: [row.id, " \u00B7 ", t(labels[row.channel.kind]), " \u00B7 ", row.enabled ? t('remove.enabled') : t('remove.disabled')] }, row.id)) : _jsx("li", { children: t('remove.none') }) }), removal.draftIds.length > 0 && _jsx("p", { children: t('remove.drafts') }), _jsxs("div", { className: "dsh-channel-actions", children: [_jsx("button", { className: "dsh-channel-ghost", ref: confirmButton, disabled: busy, onClick: () => setRemoval(null), children: t('action.cancel') }), _jsx("button", { className: "dsh-channel-danger", disabled: busy || !writable, onClick: () => void remove(), children: t('action.confirmRemove') })] })] }) }), modelsError && _jsx("p", { className: "dsh-channel-muted", children: modelsError }), catalog?.failures.length ? _jsx("p", { className: "dsh-channel-muted", children: t('error.modelsUnavailable') }) : null] })] })] });
}
function Field({ label, value, set }) { return _jsxs("label", { className: "dsh-channel-field", children: [label, _jsx("input", { value: value, autoComplete: "off", spellCheck: false, onChange: e => set(e.target.value) })] }); }
//# sourceMappingURL=Panel.js.map
import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from 'react';
/** Host timestamps arrive as ISO strings; render local wall-clock time instead. */
const formatStamp = (iso) => {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime()))
        return iso;
    const pad = (value) => String(value).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
};
export function QQBotCredentials({ ctx, t, reference, disabled, onSaved }) {
    const api = useMemo(() => ctx.remote.qqBotSetup, [ctx]), [runtime, setRuntime] = useState(''), [status, setStatus] = useState(''), [secret, setSecret] = useState(''), [busy, setBusy] = useState(false), [manual, setManual] = useState(false);
    useEffect(() => { let live = true; void api?.runtime?.().then(r => { if (live && r.ok)
        setRuntime(`${r.value.version} · ${formatStamp(r.value.startedAt)}`); }); return () => { live = false; }; }, [api]);
    const check = async () => { setBusy(true); try {
        const r = await api?.credentialStatus?.(reference);
        setStatus(r?.ok ? `${t(r.value.configured ? 'qq.credentialReady' : 'qq.credentialMissing')}${r.value.source ? ` · ${r.value.source}` : ''}` : t('qq.credentialFailed'));
    }
    catch {
        setStatus(t('qq.credentialFailed'));
    }
    finally {
        setBusy(false);
    } };
    const save = async () => { setBusy(true); try {
        const ref = `QQBOT_${crypto.randomUUID().replaceAll('-', '')}`, r = await api?.saveCredential?.(ref, secret);
        if (!r?.ok)
            throw new Error();
        setSecret('');
        setManual(false);
        onSaved(ref);
        setStatus(t('qq.credentialSaved'));
    }
    catch {
        setStatus(t('qq.credentialFailed'));
    }
    finally {
        setBusy(false);
    } };
    return _jsxs("section", { "aria-label": t('qq.credentials'), className: "dsh-channel-notice", children: [_jsxs("p", { className: "dsh-channel-muted", children: [t('qq.runtime'), " ", runtime || '…'] }), _jsxs("div", { className: "dsh-channel-actions", children: [_jsx("button", { disabled: busy || !reference || !api?.credentialStatus, onClick: () => void check(), children: t('qq.checkCredential') }), _jsx("button", { disabled: disabled || busy || !api?.saveCredential, onClick: () => setManual(v => !v), children: t('qq.manual') })] }), disabled ? _jsx("p", { className: "dsh-channel-muted", children: t('qq.disabledHint') }) : null, manual ? _jsxs("div", { children: [_jsxs("label", { className: "dsh-channel-field", children: ["AppSecret", _jsx("input", { type: "password", autoComplete: "new-password", value: secret, onChange: e => setSecret(e.target.value) })] }), _jsx("p", { className: "dsh-channel-muted", children: t('qq.credentialHint') }), _jsx("button", { className: "dsh-channel-primary", disabled: busy || !secret.trim() || disabled, onClick: () => void save(), children: t('qq.saveCredential') })] }) : null, status ? _jsx("p", { role: "status", className: "dsh-channel-muted", children: status }) : null] });
}
//# sourceMappingURL=QQBotCredentials.js.map
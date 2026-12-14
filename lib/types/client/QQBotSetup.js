import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useRef, useState } from 'react';
export function QQBotSetup({ ctx, t, disabled, onBound }) {
    const [state, setState] = useState(null), [busy, setBusy] = useState(false), [error, setError] = useState(false);
    const active = useRef(), generation = useRef(0), bound = useRef(onBound);
    bound.current = onBound;
    const api = useMemo(() => ctx.remote.qqBotSetup, [ctx]);
    useEffect(() => () => { generation.current++; if (active.current)
        void api?.cancel(active.current).catch(() => { }); }, [api]);
    useEffect(() => {
        if (!api || !state?.id || !['waiting', 'saving'].includes(state.phase))
            return;
        let live = true, timer;
        const poll = async () => {
            try {
                const result = await api.status(state.id);
                if (!live)
                    return;
                if (!result.ok)
                    throw new Error('Failed');
                const next = result.value;
                setState(next);
                if (next.phase === 'complete' && next.appId && next.ownerUserId && next.credentialRef) {
                    active.current = undefined;
                    bound.current({ appId: next.appId, ownerUserId: next.ownerUserId, credentialRef: next.credentialRef });
                    return;
                }
                if (['waiting', 'saving'].includes(next.phase))
                    timer = setTimeout(() => void poll(), 1000);
            }
            catch {
                if (live) {
                    setError(true);
                    setState(null);
                }
            }
        };
        timer = setTimeout(() => void poll(), 1000);
        return () => { live = false; clearTimeout(timer); };
    }, [api, state?.id, state?.phase]);
    const start = async () => {
        if (!api)
            return;
        const run = ++generation.current;
        setBusy(true);
        setError(false);
        try {
            const result = await api.start(`QQBOT_${crypto.randomUUID().replaceAll('-', '')}`);
            if (run !== generation.current) {
                if (result.ok)
                    void api.cancel(result.value.id);
                return;
            }
            if (!result.ok)
                throw new Error('Failed');
            active.current = result.value.id;
            setState(result.value);
        }
        catch {
            if (run === generation.current)
                setError(true);
        }
        finally {
            if (run === generation.current)
                setBusy(false);
        }
    };
    const cancel = async () => { generation.current++; if (active.current)
        await api?.cancel(active.current); active.current = undefined; setState(null); setBusy(false); };
    return _jsxs("section", { "aria-label": t('qq.setup'), className: "dsh-channel-notice", children: [_jsx("p", { children: t('qq.hint') }), _jsxs("div", { className: "dsh-channel-actions", children: [_jsx("button", { disabled: disabled || busy || !api || state?.phase === 'saving', onClick: () => void start(), children: state?.phase === 'waiting' ? t('qq.refresh') : t('qq.connect') }), state?.phase === 'waiting' ? _jsx("button", { className: "dsh-channel-ghost", onClick: () => void cancel(), children: t('action.cancel') }) : null] }), disabled && !state ? _jsx("p", { className: "dsh-channel-muted", children: t('qq.disabledHint') }) : null, busy ? _jsx("p", { role: "status", className: "dsh-channel-muted", children: t('qq.waiting') }) : null, state?.phase === 'waiting' ? _jsxs("div", { children: [state.qrSvg ? _jsx("img", { width: "240", height: "240", src: state.qrSvg, alt: t('qq.scan') }) : _jsx("p", { className: "dsh-channel-muted", children: t('qq.waiting') }), state.url ? _jsx("p", { children: _jsx("a", { href: state.url, target: "_blank", rel: "noreferrer", children: t('qq.open') }) }) : null] }) : null, state?.phase === 'saving' ? _jsx("p", { role: "status", className: "dsh-channel-muted", children: t('qq.saving') }) : null, state?.phase === 'complete' ? _jsx("p", { role: "status", className: "dsh-channel-muted", children: t('qq.complete') }) : null, error || state?.phase === 'failed' ? _jsx("p", { role: "alert", className: "dsh-channel-error", children: t('qq.failed') }) : null] });
}
//# sourceMappingURL=QQBotSetup.js.map
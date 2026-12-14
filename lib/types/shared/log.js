/** Default sink for tests and for call sites that do not pass one. */
export const silentLog = () => { };
/** Keep diagnostic identity, never arbitrary provider messages or objects. */
export function sanitizeDetail(detail) {
    if (!(detail instanceof Error))
        return `Non-Error failure (${typeof detail})`;
    const identity = detail.constructor?.name ?? 'Error';
    const name = /^(?:Error|[A-Za-z][A-Za-z0-9]{0,63}(?:Error|Exception))$/.test(identity) ? identity : 'Error';
    const code = detail.code;
    const safeCode = typeof code === 'number' && Number.isSafeInteger(code) ? String(code)
        : typeof code === 'string' && /^E[A-Z0-9_]{1,63}$/.test(code) ? code : undefined;
    return `${name}${safeCode === undefined ? '' : `[${safeCode}]`}`;
}
/** Reject when `work` does not settle inside `ms`, without cancelling it. */
export function withDeadline(work, ms, label = 'operation') {
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error(`${label} exceeded ${ms}ms`)), ms);
        timer.unref?.();
        work.then(value => { clearTimeout(timer); resolve(value); }, error => { clearTimeout(timer); reject(error); });
    });
}
//# sourceMappingURL=log.js.map
/** A timeout/abort means delivery is ambiguous; it never causes an automatic retry. */
export async function bounded(promise, timeoutMs, signal) {
    let timer;
    let onAbort = () => { };
    try {
        return await Promise.race([promise, new Promise((_, reject) => {
                onAbort = () => reject(new Error('Delivery outcome unknown'));
                timer = setTimeout(onAbort, timeoutMs);
                if (signal?.aborted)
                    onAbort();
                else
                    signal?.addEventListener('abort', onAbort, { once: true });
            })]);
    }
    finally {
        clearTimeout(timer);
        signal?.removeEventListener('abort', onAbort);
    }
}
//# sourceMappingURL=delivery.js.map
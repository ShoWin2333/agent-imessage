import { textOf } from './native.js';
/** Non-QQ turns use the official proactive policy; receipts remain in the existing outbox. */
export function registerQQExternalTurns(ctx, input) {
    return ctx.on('session/event', (session, event) => {
        if (event.type !== 'turn/end' || input.signal.aborted || session.id !== input.state().sessionId)
            return;
        const events = session.snapshotEvents(), start = events.findLastIndex(e => e.type === 'turn/start' && e.data.turn === event.data.turn);
        if (start < 0)
            return;
        const turn = events.slice(start), inputs = turn.filter((e) => e.type === 'user/message');
        if (!inputs.length || inputs.some(e => e.data.source.kind === 'dsh-channels'))
            return;
        const external = inputs.some(e => e.data.source.kind === 'user' && e.data.source.form !== 'notice');
        if (external && input.policy === 'off')
            return;
        const text = turn.filter((e) => e.type === 'assistant/message').map(e => textOf(e.data.message.content)).join('');
        if (!text)
            return;
        void (async () => {
            if (!await ctx.sessions.flush(session) || input.signal.aborted || session.id !== input.state().sessionId)
                return;
            await input.bridge.deliverExternal(`qq-external:${session.id}:${event.data.turn}`, session.id, { text, reason: 'completed' }, id => input.adapter.scheduledMessage(id, ''));
        })().catch(() => { });
    }, { global: true });
}
//# sourceMappingURL=qqbot-external.js.map
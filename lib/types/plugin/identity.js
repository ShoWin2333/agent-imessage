import { createHash } from 'node:crypto';
const digest = (value) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
/**
 * Durable scope for one channel binding: channel identity, canonical workspace,
 * permissions and model selection, exactly as documented in the migration guide.
 *
 * The credential reference and the activation flag are deliberately excluded:
 * rotating a credential or enabling/disabling a binding must keep its session,
 * its dedupe window and its own receipt journal.
 */
export function bindingKey(binding) {
    const { enabled: _enabled, credentialRef: _credentialRef, ...identity } = binding;
    if (binding.channel.kind === 'qqbot') {
        const { id, kind, appId, ownerUserId } = binding.channel;
        // Keep the existing private-chat identity while removing the scope option.
        return digest({ ...identity, channel: { id, kind, appId, ownerUserId, scope: 'c2c' }, identityVersion: 2 });
    }
    return digest(identity);
}
/** Exact historical hashes for the same binding; never search arbitrary sessions. */
export function priorQQBindingKeys(binding) {
    if (binding.channel.kind !== 'qqbot')
        return [];
    const { enabled: _, credentialRef, ...identity } = binding;
    const { showToolResults: _tools, sendPresentedFiles: _files, maxFiles: _max, ...channel } = binding.channel;
    const beforeFeatures = { ...identity, channel };
    return [digest(identity), digest(beforeFeatures), digest({ ...identity, credentialRef }), digest({ ...beforeFeatures, credentialRef })];
}
/**
 * Previous scope key, which also folded the credential reference into the hash.
 * Only used to carry an existing row forward; never written by new code.
 */
export function legacyBindingKey(binding) {
    const { enabled: _enabled, ...identity } = binding;
    return digest(identity);
}
const scopedSession = (id, key) => id.startsWith(`channels-${key}-`) && id.length > `channels-${key}-`.length;
export function ownsSession(id, key, legacy) {
    return scopedSession(id, key) || !!legacy && /^[a-f0-9]{64}$/.test(legacy.key)
        && scopedSession(id, legacy.key) && legacy.sessionIds.includes(id);
}
/** Shared ownership check for native resume, receipt recovery and project metadata. */
export function ownedSessionIds(value, key) {
    if (!value || typeof value !== 'object')
        return [];
    const row = value;
    const scopeKey = typeof row.scopeKey === 'string' && /^[a-f0-9]{64}$/.test(row.scopeKey) ? row.scopeKey : key;
    const ids = [row.sessionId];
    if (Array.isArray(row.receipts))
        for (const receipt of row.receipts) {
            if (receipt && typeof receipt === 'object')
                ids.push(receipt.sessionId);
        }
    const legacy = row.legacyIdentity;
    const validLegacy = legacy && typeof legacy.key === 'string' && Array.isArray(legacy.sessionIds) ? legacy : undefined;
    return [...new Set(ids.filter((id) => typeof id === 'string' && ownsSession(id, scopeKey, validLegacy)))];
}
/**
 * Only the legacy key derived from the full configured identity can grant old IDs.
 * Preserve the source row and current journal. Also repairs a row already copied by
 * an earlier build, without granting arbitrary sessions sharing the old prefix.
 */
export function migrateBindingState(binding, current, previous) {
    if (!previous || current?.legacyIdentity)
        return current;
    const row = current ?? previous;
    const key = legacyBindingKey(binding);
    const sessionIds = ownedSessionIds({ sessionId: previous.sessionId, receipts: previous.receipts }, key);
    if (!sessionIds.length)
        return row;
    return { ...row, legacyIdentity: { key, sessionIds } };
}
//# sourceMappingURL=identity.js.map
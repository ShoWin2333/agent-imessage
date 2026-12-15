import type { Binding } from './config.js';
import type { BindingState } from './bridge.js';
/**
 * Durable scope for one channel binding: channel identity, canonical workspace,
 * permissions and model selection, exactly as documented in the migration guide.
 *
 * The credential reference and the activation flag are deliberately excluded:
 * rotating a credential or enabling/disabling a binding must keep its session,
 * its dedupe window and its own receipt journal.
 */
export declare function bindingKey(binding: Binding): string;
/** Exact historical hashes for the same binding; never search arbitrary sessions. */
export declare function priorQQBindingKeys(binding: Binding): string[];
/**
 * Previous scope key, which also folded the credential reference into the hash.
 * Only used to carry an existing row forward; never written by new code.
 */
export declare function legacyBindingKey(binding: Binding): string;
/** An explicit grant for the exact sessions found in this binding's old journal. */
export interface LegacySessionIdentity {
    key: string;
    sessionIds: string[];
}
export declare function ownsSession(id: string, key: string, legacy?: LegacySessionIdentity): boolean;
/** Shared ownership check for native resume, receipt recovery and project metadata. */
export declare function ownedSessionIds(value: unknown, key: string): string[];
/**
 * Only the legacy key derived from the full configured identity can grant old IDs.
 * Preserve the source row and current journal. Also repairs a row already copied by
 * an earlier build, without granting arbitrary sessions sharing the old prefix.
 */
export declare function migrateBindingState(binding: Binding, current: BindingState | undefined, previous: BindingState | undefined): BindingState | undefined;
//# sourceMappingURL=identity.d.ts.map
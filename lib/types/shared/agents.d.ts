/** Settings metadata only. Never add these fields to a binding's durable identity. */
export interface AgentGroup {
    id: string;
    name: string;
    cwd: string;
    bindingIds: string[];
}
export declare const MAX_AGENTS = 32;
interface GroupBinding {
    id: string;
    cwd: string;
}
/** Retain the previous prefix + directory grouping for bindings without metadata. */
export declare function resolveAgentGroups(bindings: readonly GroupBinding[], agents?: readonly AgentGroup[]): AgentGroup[];
/** Native settings and the browser enforce the same metadata constraints. */
export declare function agentGroupIssue(bindings: readonly GroupBinding[], agents: readonly AgentGroup[]): string | undefined;
export {};
//# sourceMappingURL=agents.d.ts.map
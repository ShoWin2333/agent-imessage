import type { BindingStatus } from './management.js';
export interface ChannelStatusSource {
    /** Current lifecycle state for every configured binding, in configuration order. */
    readonly status: () => {
        bindings: BindingStatus[];
        configError?: string;
    };
    /** Binding ids the Host is currently trying to keep connected. */
    readonly enabled: () => ReadonlySet<string>;
}
/**
 * Read-only visibility for the model: which channels exist, whether each is
 * enabled, and how its transport is doing. Message content, credentials and
 * session identifiers stay out of the result.
 */
export declare function channelStatusTool(source: ChannelStatusSource): import("@deepseek-ai/dsh-tools").ToolDefinition;
//# sourceMappingURL=tool.d.ts.map
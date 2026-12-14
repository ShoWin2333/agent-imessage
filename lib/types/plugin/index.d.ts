import { Config as NativeConfig } from './schema.js';
import { Context, type Volatile } from '@deepseek-ai/cordis';
import { z } from 'zod';
import { pluginConfigSchema, type Binding } from './config.js';
import type { AgentGroup } from '../shared/agents.js';
export declare const name = "dsh-channels";
export declare const inject: string[];
export { bindingSchema, pluginConfigSchema } from './config.js';
export { bindingKey } from './identity.js';
export type { Binding } from './config.js';
export type Config = z.input<typeof pluginConfigSchema>;
export declare const Config: typeof NativeConfig;
export declare const channelDomain: {
    name: string;
    version: number;
    tables: {
        bindings: import("@deepseek-ai/dsh-storage-domain").DomainTableSpec<string, {
            receipts: {
                id: string;
                inputId: string;
                sessionId: string;
                delivery: "sent" | "uncertain" | "sending" | "pending";
                media?: {
                    callId: string;
                    name: string;
                    bytes: number;
                    mode: "file" | "image" | "voice";
                    delivery: "sent" | "uncertain" | "sending";
                }[] | undefined;
                result?: {
                    text: string;
                    reason: string;
                    suppressed?: boolean | undefined;
                } | undefined;
            }[];
            scopeKey?: string | undefined;
            sessionId?: string | undefined;
            preferences?: {
                model?: {
                    provider: string;
                    model: string;
                } | undefined;
                preset?: string | undefined;
            } | undefined;
            legacyIdentity?: {
                key: string;
                sessionIds: string[];
            } | undefined;
        }>;
        adapters: import("@deepseek-ai/dsh-storage-domain").DomainTableSpec<string, {
            seen: string[];
            legacySeen?: string[] | undefined;
            channelCursor?: string | undefined;
            weixinContext?: string | undefined;
        }>;
    };
};
/** Loading or saving disabled bindings never resolves credentials or starts consumers. */
export declare function apply(ctx: Context, config?: Config | {
    bindings: Volatile<Binding[]>;
    agents?: Volatile<AgentGroup[]>;
}): Promise<void>;
//# sourceMappingURL=index.d.ts.map
import type { Context } from '@deepseek-ai/cordis';
import type { BindingCommands } from './commands.js';
import type { NativePreferences } from './bridge.js';
import { type LegacySessionIdentity } from './identity.js';
import type { QQPresentationOptions } from './qqbot-presentation.js';
export declare const commandLink: (command: string, label: string) => string;
export declare class QQCommands implements BindingCommands {
    private readonly ctx;
    private readonly input;
    constructor(ctx: Context, input: {
        binding: string;
        legacyIdentity?: LegacySessionIdentity | undefined;
        model?: {
            provider: string;
            model: string;
        } | undefined;
        options: QQPresentationOptions & {
            streaming?: boolean;
        };
        lifetime?: Context;
    });
    matches(text: string): boolean;
    run(text: string, scope: Parameters<BindingCommands['run']>[1]): Promise<{
        text: string;
        preferences?: never;
    } | {
        text: string;
        preferences: {
            preset: string;
            model?: {
                provider: string;
                model: string;
            } | undefined;
        };
    } | {
        text: string;
        preferences: {
            model: {
                provider: string;
                model: string;
            };
            preset?: string | undefined;
        };
    }>;
    private flush;
    command(text: string, sessionId: string | undefined, preferences: NativePreferences): Promise<{
        text: string;
        preferences?: never;
    } | {
        text: string;
        preferences: {
            preset: string;
            model?: {
                provider: string;
                model: string;
            } | undefined;
        };
    } | {
        text: string;
        preferences: {
            model: {
                provider: string;
                model: string;
            };
            preset?: string | undefined;
        };
    }>;
}
//# sourceMappingURL=qqbot-commands.d.ts.map
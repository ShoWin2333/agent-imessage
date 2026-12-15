import type { Context } from '@deepseek-ai/cordis';
import { TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import type { Binding } from './config.js';
interface Workspace {
    id: string;
    path: string;
    title: string;
    attachSession(id: string): Promise<void>;
}
interface ProjectContext {
    storageDomain: {
        get(name: string): {
            table(name: string): {
                get(key: string): unknown;
            };
        } | undefined;
    };
    sessionPersistence: {
        stat(id: string): Promise<{
            header: {
                cwd?: string;
            };
        } | undefined>;
    };
    workspaceRegistry: {
        create(cwd: string, title?: string): Promise<Workspace>;
    };
}
export interface ChannelProject {
    id: string;
    cwd: string;
    title: string;
    bindingIds: string[];
}
export interface ProjectGroupStatus {
    projects: ChannelProject[];
    pending: string[];
    errors: Array<{
        bindingId: string;
        code: string;
    }>;
}
/** Match the channel's durable key exactly, including canonical cwd, excluding activation. */
export declare function projectBindingKey(binding: Binding): string;
/**
 * Independent metadata contribution: never opens histories, agents, transports or the
 * channel domain. Bindings come from the live Channel Manager, so a saved draft and the
 * runtime can never disagree about which sessions this plugin owns.
 */
export declare class ChannelProjectGroups {
    private readonly ctx;
    private readonly bindings;
    private readonly canonical;
    private tail;
    private generation;
    private closed;
    private value;
    constructor(ctx: ProjectContext, bindings: () => readonly Binding[], canonical?: (path: string) => Promise<string>);
    status(): ProjectGroupStatus;
    private enabled;
    sessionCreated(id: string): Promise<void>;
    refresh(): Promise<void>;
    private active;
    private keyOf;
    private bindingCurrent;
    private reconcile;
    close(): Promise<void>;
}
export declare class ChannelProjectsController extends TypertRemoteService {
    private readonly groups;
    constructor(ctx: Context, groups: ChannelProjectGroups);
    status(): ProjectGroupStatus;
}
export declare const name = "dsh-channel-projects";
export declare const inject: string[];
export declare function apply(ctx: Context): Promise<void>;
export {};
//# sourceMappingURL=project-groups.d.ts.map
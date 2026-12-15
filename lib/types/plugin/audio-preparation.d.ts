import { Readable, type Writable } from 'node:stream';
import { type OutboundMediaPayload } from '../media.js';
/** Structural subsets of the inspected agent-composed subprocess/sandbox contracts. */
export interface VoiceSubprocessHandle {
    readonly stdin: Writable | undefined;
    readonly stdout: Readable | undefined;
    readonly stderr: Readable | undefined;
    readonly done: Promise<{
        exitCode: number | null;
        signal: NodeJS.Signals | null;
    }>;
    terminate(): void;
    waitForExit(signal?: AbortSignal): Promise<boolean>;
}
export interface VoiceSubprocess {
    resolveExecutable(command: string, env?: Readonly<Record<string, string>>, signal?: AbortSignal): Promise<string>;
    spawn(spec: {
        argv: readonly string[];
        cwd: string;
        stdio: {
            stdin: 'pipe';
            stdout: 'pipe';
            stderr: 'pipe';
        };
        graceMs: number;
        signal?: AbortSignal;
    }): VoiceSubprocessHandle;
}
export interface VoiceExecutionPolicy {
    mode: 'read-only' | 'workspace-write' | 'danger-full-access';
    workspaceRoot: string;
}
export interface VoicePreparationServices {
    /** Resolve these from the initiating agent's context, never the plugin host. */
    subprocess?: VoiceSubprocess;
    sandbox?: {
        confine(argv: readonly string[], policy: VoiceExecutionPolicy & {
            mode: 'read-only' | 'workspace-write';
        }, signal?: AbortSignal): Promise<{
            argv: string[];
        }>;
    };
    /** Resolve per execution with agent.ctx.sandboxPolicy.resolve({ session }). */
    policy?: VoiceExecutionPolicy;
    /** Directory in the composed provider's execution world. */
    cwd: string;
    /** Trusted deployment setting only; defaults to portable PATH lookup of ffmpeg. */
    executable?: string;
    /** Total deadline for lookup, confinement, conversion and PCM decoding. */
    timeoutMs?: number;
}
export type VoicePreparationResult = {
    status: 'prepared';
    media: OutboundMediaPayload;
} | {
    status: 'unavailable';
    media: OutboundMediaPayload;
    note: string;
};
/**
 * Prepare already-approved, bounded audio bytes for native voice delivery. No
 * paths from media enter argv; both passes use pipes, a fixed protocol whitelist,
 * no temporary files, and only the initiating agent's composed capabilities.
 * Missing optional capabilities return an explicit file-fallback note. Denials,
 * invalid audio, resource limits and cancellation throw (never retry unconfined).
 */
export declare function prepareVoiceMedia(media: OutboundMediaPayload, services: VoicePreparationServices, signal?: AbortSignal): Promise<VoicePreparationResult>;
//# sourceMappingURL=audio-preparation.d.ts.map
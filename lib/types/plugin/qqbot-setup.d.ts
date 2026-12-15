import type { Context } from '@deepseek-ai/cordis';
import { TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import type { QrConnectCallbacks, QrConnectOptions } from '@tencent-connect/qqbot-connector';
export type QQSetupState = {
    id: string;
    phase: 'waiting' | 'saving' | 'complete' | 'failed' | 'cancelled';
    url?: string;
    qrSvg?: string;
    appId?: string;
    ownerUserId?: string;
    credentialRef?: string;
};
export declare class QQBotSetup {
    private readonly save;
    private readonly configured;
    private readonly connect?;
    private scans;
    constructor(save: (reference: string, value: string) => Promise<void>, configured: (reference: string) => Promise<boolean>, connect?: ((callbacks: QrConnectCallbacks, options: QrConnectOptions) => () => void) | undefined);
    start(reference: string): Promise<QQSetupState>;
    private finish;
    status(id: string): {
        id: string;
        phase: "waiting" | "saving" | "complete" | "failed" | "cancelled";
        url?: string;
        qrSvg?: string;
        appId?: string;
        ownerUserId?: string;
        credentialRef?: string;
    };
    cancel(id: string): Promise<void>;
    close(): Promise<void>;
}
export declare class QQBotSetupController extends TypertRemoteService {
    static inject: string[];
    private readonly setup;
    private readonly startedAt;
    constructor(ctx: Context);
    start(reference: string): Promise<QQSetupState>;
    status(id: string): QQSetupState;
    cancel(id: string): Promise<void>;
    runtime(): {
        version: string;
        startedAt: string;
    };
    credentialStatus(reference: string): Promise<{
        configured: boolean;
        writable: boolean;
        source?: string;
    }>;
    saveCredential(reference: string, value: string): Promise<void>;
}
//# sourceMappingURL=qqbot-setup.d.ts.map
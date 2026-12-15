import type { RuntimeView } from '../types.js';
import type { ChannelConnection, ChannelFactory, ChannelMessage } from './types.js';
/** Supervisor callbacks. */
export interface ChannelSupervisorOptions {
    /** Initial reconnect delay in milliseconds. */
    reconnectMinMs: number;
    /** Maximum reconnect delay in milliseconds. */
    reconnectMaxMs: number;
    /** Called for every public runtime transition. */
    onState(state: RuntimeView): void;
    /** Called for every accepted inbound text message. */
    onMessage(message: ChannelMessage): Promise<void>;
    /** Random source used for reconnect jitter. */
    random?: () => number;
    /** Clock used for public state timestamps. */
    now?: () => number;
}
/** Serialized Channel stop/start lifecycle with bounded exponential reconnect. */
export declare class ChannelSupervisor<Config extends object> {
    private readonly factory;
    private readonly options;
    private readonly random;
    private readonly now;
    private desired;
    private connection;
    private operation;
    private generation;
    private reconnectAttempt;
    private retryTimer;
    private stateValue;
    /** Construct one listener supervisor. */
    constructor(factory: ChannelFactory<Config>, options: ChannelSupervisorOptions);
    /** Current public listener health. */
    get state(): RuntimeView;
    /** Whether interaction delivery is healthy enough to claim DSH prompts. */
    get healthy(): boolean;
    scheduledMessage(id: string, text: string): Promise<ChannelMessage>;
    /** Open and validate a replacement connection without disturbing the active listener. */
    prepare(config: Config): Promise<ChannelConnection>;
    /** Atomically adopt a prepared listener, then release the previous one. */
    activate(config: Config, connection: ChannelConnection): Promise<void>;
    /** Atomically replace the desired configuration and restart the listener. */
    restart(config: Config): Promise<void>;
    /** Retry the current configuration immediately. */
    retry(): Promise<void>;
    /** Stop local routing while preserving Photon cloud resources. */
    stop(): Promise<void>;
    private enqueue;
    private startCurrent;
    private consume;
    private retireAndReconnect;
    private scheduleReconnect;
    private stopCurrent;
    private publish;
}
//# sourceMappingURL=supervisor.d.ts.map
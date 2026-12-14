import type { Context } from '@deepseek-ai/cordis';
import type { ApprovalOutcome, ApprovalRequestEvent } from '@deepseek-ai/dsh-user-approval/types';
import type { ApprovalInteraction } from './interaction-types.js';
type ChannelAnswerer = (request: ApprovalInteraction, settled: Promise<ApprovalOutcome>) => Promise<ApprovalOutcome>;
/** DSH owns the request and audit. Both surfaces answer that one request. */
export declare function registerSharedApprovals(ctx: Context, ownsSession: (request: ApprovalRequestEvent) => boolean, channel: ChannelAnswerer): () => void;
export {};
//# sourceMappingURL=shared-approvals.d.ts.map
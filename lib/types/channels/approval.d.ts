import type { ApprovalOutcome } from '@deepseek-ai/dsh-user-approval/types';
/** A channel prompt can expire while the native desktop request remains open. */
export type ApprovalPromptOutcome = ApprovalOutcome | 'expired';
/** Leave room for every fixed settlement label without truncating tool context. */
export declare const APPROVAL_STATUS_RESERVE = 64;
export declare function approvalStatus(outcome: ApprovalPromptOutcome): string;
//# sourceMappingURL=approval.d.ts.map
import type { ChannelMessage } from '../channels/types.js';
import type { ApprovalOutcome } from '@deepseek-ai/dsh-user-approval';
import { type AskUserQuestionAnswer, type AskUserQuestionItem } from '@deepseek-ai/dsh-user-questions';
import type { ApprovalInteraction, QuestionInteraction } from './interaction-types.js';
/** Ephemeral reply capabilities only; native DSH retains policy, audit and execution. */
export declare class ChannelInteractions {
    private readonly healthy;
    private readonly timeoutMs;
    private readonly pending;
    constructor(healthy: () => boolean, timeoutMs?: number);
    approval(scope: ApprovalInteraction, message: ChannelMessage, settled?: Promise<ApprovalOutcome>): Promise<ApprovalOutcome>;
    question(scope: QuestionInteraction, message: ChannelMessage): Promise<AskUserQuestionAnswer>;
    private wait;
    /** Must be called only after durable command admission in this binding's bridge. */
    reply(command: string): string;
    cancel(): void;
}
export declare function parseAnswer(questions: AskUserQuestionItem[], raw: string): AskUserQuestionAnswer;
//# sourceMappingURL=interactions.d.ts.map
import { z } from 'zod';
export declare const channelSchema: z.ZodPipe<z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodString;
    kind: z.ZodLiteral<"imessage">;
    projectId: z.ZodString;
    senderPhoneNumber: z.ZodString;
    assignedPhoneNumber: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    id: z.ZodString;
    kind: z.ZodLiteral<"telegram">;
    botId: z.ZodString;
    ownerUserId: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    id: z.ZodString;
    kind: z.ZodLiteral<"weixin">;
    accountId: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    id: z.ZodString;
    kind: z.ZodLiteral<"qqbot">;
    appId: z.ZodString;
    ownerUserId: z.ZodString;
    streaming: z.ZodDefault<z.ZodBoolean>;
    showToolResults: z.ZodDefault<z.ZodBoolean>;
    sendPresentedFiles: z.ZodDefault<z.ZodBoolean>;
    maxFiles: z.ZodDefault<z.ZodNumber>;
    externalTurns: z.ZodDefault<z.ZodEnum<{
        off: "off";
        c2c: "c2c";
    }>>;
    visionProvider: z.ZodOptional<z.ZodString>;
    visionModel: z.ZodOptional<z.ZodString>;
    scope: z.ZodOptional<z.ZodLiteral<"c2c">>;
    requireMention: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>], "kind">, z.ZodTransform<{
    id: string;
    kind: "imessage";
    projectId: string;
    senderPhoneNumber: string;
    assignedPhoneNumber: string;
} | {
    id: string;
    kind: "telegram";
    botId: string;
    ownerUserId: string;
} | {
    id: string;
    kind: "weixin";
    accountId: string;
} | {
    id: string;
    kind: "qqbot";
    appId: string;
    ownerUserId: string;
    streaming: boolean;
    showToolResults: boolean;
    sendPresentedFiles: boolean;
    maxFiles: number;
    externalTurns: "off" | "c2c";
    visionProvider?: string | undefined;
    visionModel?: string | undefined;
}, {
    id: string;
    kind: "imessage";
    projectId: string;
    senderPhoneNumber: string;
    assignedPhoneNumber: string;
} | {
    id: string;
    kind: "telegram";
    botId: string;
    ownerUserId: string;
} | {
    id: string;
    kind: "weixin";
    accountId: string;
} | {
    id: string;
    kind: "qqbot";
    appId: string;
    ownerUserId: string;
    streaming: boolean;
    showToolResults: boolean;
    sendPresentedFiles: boolean;
    maxFiles: number;
    externalTurns: "off" | "c2c";
    visionProvider?: string | undefined;
    visionModel?: string | undefined;
    scope?: "c2c" | undefined;
    requireMention?: boolean | undefined;
}>>;
export type ChannelConfig = z.infer<typeof channelSchema>;
//# sourceMappingURL=config.d.ts.map
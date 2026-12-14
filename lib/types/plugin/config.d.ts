import { z } from 'zod';
export declare const agentGroupSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    cwd: z.ZodString;
    bindingIds: z.ZodArray<z.ZodString>;
}, z.core.$strict>;
export declare const bindingSchema: z.ZodPipe<z.ZodObject<{
    id: z.ZodString;
    enabled: z.ZodDefault<z.ZodBoolean>;
    model: z.ZodOptional<z.ZodObject<{
        provider: z.ZodString;
        model: z.ZodString;
        reasoningEffort: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
    cwd: z.ZodString;
    channel: z.ZodPipe<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
    credentialRef: z.ZodString;
    directTelegramVoice: z.ZodOptional<z.ZodBoolean>;
    permissionPreset: z.ZodString;
    weixin: z.ZodOptional<z.ZodObject<{
        ownerUserId: z.ZodString;
        baseUrl: z.ZodString;
    }, z.core.$strict>>;
}, z.core.$strict>, z.ZodTransform<{
    id: string;
    enabled: boolean;
    cwd: string;
    channel: {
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
    };
    credentialRef: string;
    permissionPreset: string;
    model?: {
        provider: string;
        model: string;
        reasoningEffort?: string | undefined;
    } | undefined;
    weixin?: {
        ownerUserId: string;
        baseUrl: string;
    } | undefined;
}, {
    id: string;
    enabled: boolean;
    cwd: string;
    channel: {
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
    };
    credentialRef: string;
    permissionPreset: string;
    model?: {
        provider: string;
        model: string;
        reasoningEffort?: string | undefined;
    } | undefined;
    directTelegramVoice?: boolean | undefined;
    weixin?: {
        ownerUserId: string;
        baseUrl: string;
    } | undefined;
}>>;
/**
 * Structure stays declarative so the native Settings page can reserialize it.
 * Cross-field meaning comes from the shared rules module, which the settings
 * panel also uses, so a saved draft cannot pass one validator and fail the other.
 */
export declare const pluginConfigSchema: z.ZodObject<{
    bindings: z.ZodDefault<z.ZodArray<z.ZodPipe<z.ZodObject<{
        id: z.ZodString;
        enabled: z.ZodDefault<z.ZodBoolean>;
        model: z.ZodOptional<z.ZodObject<{
            provider: z.ZodString;
            model: z.ZodString;
            reasoningEffort: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>>;
        cwd: z.ZodString;
        channel: z.ZodPipe<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
        credentialRef: z.ZodString;
        directTelegramVoice: z.ZodOptional<z.ZodBoolean>;
        permissionPreset: z.ZodString;
        weixin: z.ZodOptional<z.ZodObject<{
            ownerUserId: z.ZodString;
            baseUrl: z.ZodString;
        }, z.core.$strict>>;
    }, z.core.$strict>, z.ZodTransform<{
        id: string;
        enabled: boolean;
        cwd: string;
        channel: {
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
        };
        credentialRef: string;
        permissionPreset: string;
        model?: {
            provider: string;
            model: string;
            reasoningEffort?: string | undefined;
        } | undefined;
        weixin?: {
            ownerUserId: string;
            baseUrl: string;
        } | undefined;
    }, {
        id: string;
        enabled: boolean;
        cwd: string;
        channel: {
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
        };
        credentialRef: string;
        permissionPreset: string;
        model?: {
            provider: string;
            model: string;
            reasoningEffort?: string | undefined;
        } | undefined;
        directTelegramVoice?: boolean | undefined;
        weixin?: {
            ownerUserId: string;
            baseUrl: string;
        } | undefined;
    }>>>>;
    agents: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        cwd: z.ZodString;
        bindingIds: z.ZodArray<z.ZodString>;
    }, z.core.$strict>>>;
}, z.core.$strict>;
export type Binding = z.output<typeof bindingSchema>;
//# sourceMappingURL=config.d.ts.map
export declare const MAX_BINDINGS = 32;
export declare const IDENTIFIER_RE: RegExp;
export declare const CREDENTIAL_RE: RegExp;
export declare const PHONE_RE: RegExp;
export declare const TELEGRAM_ID_RE: RegExp;
export declare const ORIGIN_RE: RegExp;
export type ChannelKind = 'imessage' | 'telegram' | 'weixin' | 'qqbot';
export declare const isChannelKind: (kind: unknown) => kind is ChannelKind;
export interface RuleChannel {
    readonly id: string;
    readonly kind: ChannelKind;
    readonly projectId?: string | undefined;
    readonly senderPhoneNumber?: string | undefined;
    readonly assignedPhoneNumber?: string | undefined;
    readonly appId?: string | undefined;
    readonly botId?: string | undefined;
    readonly ownerUserId?: string | undefined;
    readonly accountId?: string | undefined;
}
export interface RuleBinding {
    readonly id: string;
    readonly cwd: string;
    readonly credentialRef: string;
    readonly permissionPreset: string;
    readonly channel: RuleChannel;
    readonly weixin?: {
        readonly ownerUserId: string;
        readonly baseUrl: string;
    } | undefined;
}
export type BindingIssueCode = 'too-many' | 'id-format' | 'id-duplicate' | 'channel-id' | 'channel-kind' | 'cwd-absolute' | 'credential-ref' | 'permission-preset' | 'channel-field' | 'channel-format' | 'weixin-owner' | 'weixin-origin' | 'account-duplicate';
export interface BindingIssue {
    readonly code: BindingIssueCode;
    readonly bindingId?: string;
    readonly field?: string;
}
/** Return every semantic problem, in stable field order, for one draft or saved config. */
export declare function bindingIssues(bindings: readonly RuleBinding[]): BindingIssue[];
//# sourceMappingURL=rules.d.ts.map
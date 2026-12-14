interface Attachment {
    content_type: string;
    filename?: string | undefined;
    url?: string | undefined;
    size?: number | undefined;
    asr_refer_text?: string | undefined;
}
/** Official attachment pipeline, scoped to the existing session workspace instead of a global home. */
export declare function receiveAttachments(attachments: readonly Attachment[], cwd: string, signal: AbortSignal): Promise<string[]>;
export {};
//# sourceMappingURL=qqbot-media.d.ts.map
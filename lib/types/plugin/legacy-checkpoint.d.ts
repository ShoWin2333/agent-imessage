export declare function legacyCheckpoint(value: unknown, kind: string): {
    seen: string[];
    legacySeen: string[];
    channelCursor?: string;
};
export declare function wasLegacyMessage(seen: ReadonlySet<string>, id: string): boolean;
//# sourceMappingURL=legacy-checkpoint.d.ts.map
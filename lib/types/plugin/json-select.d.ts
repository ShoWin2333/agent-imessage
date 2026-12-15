/** Streaming whitelist projection: skipped values are never decoded or retained. */
export declare function selectJson(source: AsyncIterable<Uint8Array>, paths: readonly (readonly string[])[], maxBytes?: number, presenceOnly?: boolean): Promise<Map<string, unknown>>;
//# sourceMappingURL=json-select.d.ts.map
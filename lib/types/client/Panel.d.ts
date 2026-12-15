import type { Binding, ClientContext, ConfigForm, PermissionCatalog } from './contracts.js';
export type Translate = (key: string) => string;
export declare function translate(ctx: ClientContext): Translate;
export declare function phaseLabel(phase: string | undefined, enabled: boolean, t?: Translate): string;
/** Shared semantic rules; the Host runs the same function before activation. */
export declare function validateBindings(bindings: Binding[], t?: Translate): string | undefined;
export declare function ChannelPanel({ ctx, channelForm, view, presets }: {
    ctx: ClientContext;
    channelForm: ConfigForm;
    view?: string;
    presets?: PermissionCatalog | undefined;
}): string | import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=Panel.d.ts.map
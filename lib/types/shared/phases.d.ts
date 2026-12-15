/**
 * Channel lifecycle vocabulary shared by the Host controller and the settings panel.
 * The panel maps every phase to one localized label; an unknown phase degrades to a
 * neutral "unconfirmed" label instead of guessing a connection state.
 */
export declare const PHASES: readonly ["stopped", "starting", "listening", "retrying", "failed", "stopping", "error", "disabled", "idle"];
export type Phase = (typeof PHASES)[number];
export declare function isPhase(value: string): value is Phase;
//# sourceMappingURL=phases.d.ts.map
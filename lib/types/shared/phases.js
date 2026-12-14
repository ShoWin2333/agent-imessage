/**
 * Channel lifecycle vocabulary shared by the Host controller and the settings panel.
 * The panel maps every phase to one localized label; an unknown phase degrades to a
 * neutral "unconfirmed" label instead of guessing a connection state.
 */
export const PHASES = [
    'stopped',
    'starting',
    'listening',
    'retrying',
    'failed',
    'stopping',
    'error',
    'disabled',
    'idle',
];
export function isPhase(value) {
    return PHASES.includes(value);
}
//# sourceMappingURL=phases.js.map
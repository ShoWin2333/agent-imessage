import type { Binding, ClientContext } from './contracts.js';
import type { Translate } from './Panel.js';
export declare function QQBotSetup({ ctx, t, disabled, onBound }: {
    ctx: ClientContext;
    t: Translate;
    disabled: boolean;
    onBound: (value: Pick<Binding, 'credentialRef'> & {
        appId: string;
        ownerUserId: string;
    }) => void;
}): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=QQBotSetup.d.ts.map
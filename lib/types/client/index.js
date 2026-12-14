import { TYPERT_REMOTE } from '@showin2333/dsh-plugin-channels/remote';
import { installPanel } from './bootstrap.js';
export const inject = ['slots', 'configForms', 'uiWorkspace', 'locale', 'remote', 'remote.session'];
export async function apply(context) {
    return installPanel(context, TYPERT_REMOTE);
}
//# sourceMappingURL=index.js.map
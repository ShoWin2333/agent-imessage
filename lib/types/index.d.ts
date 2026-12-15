/** DeepSeek Harness channel plugin; DSH owns all agent execution. */
export { apply, name, inject, Config } from './plugin/index.js';
export type { Binding } from './plugin/index.js';
export type { ChannelAdapter, ChannelMessage, ChannelConnection, ChannelFactory } from './channels/types.js';
export type { IMessageAdapter } from './channels/imessage.js';
export type { TelegramAdapter } from './channels/telegram.js';
export type { QQBotAdapter } from './channels/qqbot.js';
export type { WeixinAdapter } from './channels/weixin.js';
export { ChannelsController } from './plugin/management.js';
//# sourceMappingURL=index.d.ts.map
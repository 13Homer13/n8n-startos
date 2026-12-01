import { configJson } from '../fileModels/config.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

export const toggleChat = sdk.Action.withoutInput(
  'toggle-chat',

  async ({ effects }) => {
    const on = await configJson.read((c) => c.chatHub).const(effects)
    return {
      name: on ? i18n('Disable Chat') : i18n('Enable Chat'),
      description: on
        ? i18n("n8n's Chat section is on. Run this action to turn it off.")
        : i18n("n8n's Chat section is off. Run this action to turn it on."),
      warning: on
        ? i18n(
            'n8n restarts, and the Chat section disappears for every user. Saved chats are kept but not shown.',
          )
        : i18n(
            'n8n restarts, and the Chat section appears for every user. n8n has deprecated Chat and removes it in n8n 4.',
          ),
      allowedStatuses: 'any',
      group: null,
      visibility: 'enabled',
    }
  },

  async ({ effects }) => {
    const on = await configJson.read((c) => c.chatHub).once()
    await configJson.merge(effects, { chatHub: !on })
  },
)

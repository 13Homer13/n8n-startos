import { primaryUrl } from '../primaryUrl'
import { sdk } from '../sdk'
import { connectAiServices } from './connectAiServices'
import { manageSmtp } from './manageSmtp'
import { resetOwnerPassword } from './resetOwnerPassword'
import { toggleChat } from './toggleChat'

export const actions = sdk.Actions.of()
  .addAction(primaryUrl.action)
  .addAction(connectAiServices)
  .addAction(manageSmtp)
  .addAction(resetOwnerPassword)
  .addAction(toggleChat)

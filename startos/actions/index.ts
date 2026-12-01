import { primaryUrl } from '../primaryUrl'
import { sdk } from '../sdk'
import { manageSmtp } from './manageSmtp'
import { resetOwnerPassword } from './resetOwnerPassword'
import { toggleChat } from './toggleChat'

export const actions = sdk.Actions.of()
  .addAction(primaryUrl.action)
  .addAction(manageSmtp)
  .addAction(resetOwnerPassword)
  .addAction(toggleChat)

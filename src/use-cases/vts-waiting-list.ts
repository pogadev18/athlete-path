import { createVtsWaitingListEntry } from '@/data-access/vts-waiting-list'

import { VtsWaitingList } from '@/db/schema'

export async function createVtsWaitingListUseCase(entry: {
  email: string
  phoneNumber?: string | null
  agreedToTerms: boolean
}): Promise<VtsWaitingList> {
  return await createVtsWaitingListEntry(entry)
}

import { vtsWaitingList, NewVtsWaitingList, VtsWaitingList } from '@/db/schema'
import { database } from '@/db'

/**
  Create a new entry in the VTS waiting list
 */
export async function createVtsWaitingListEntry(entry: Omit<NewVtsWaitingList, 'id'>) {
  const [newEntry] = await database.insert(vtsWaitingList).values(entry).returning()
  return newEntry as VtsWaitingList
}

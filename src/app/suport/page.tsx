import type { Metadata } from 'next'

import { applicationName } from '@/app-config'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Susține Sportul Românesc`,
    description:
      'Transformă sportul românesc dintr-un miracol în sistemul care propulsează tinerii talentați spre excelență. Susține direct sportivii din România.'
  }
}

// Client component for interactive functionality
import { SupportPageClient } from './support-page-client'

export default function SupportPage() {
  return <SupportPageClient />
}

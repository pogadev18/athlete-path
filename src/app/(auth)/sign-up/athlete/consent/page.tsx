import { Suspense } from 'react'
import ConsentContent from './components/consent-content'

export default function ConsentPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ConsentContent />
    </Suspense>
  )
}
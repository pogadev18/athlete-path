import { Suspense } from 'react'
import CreateAccountContent from './components/create-account-content'

export default function CreateAccountPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CreateAccountContent />
    </Suspense>
  )
}
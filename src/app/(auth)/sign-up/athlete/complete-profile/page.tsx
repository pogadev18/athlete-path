import { Suspense } from 'react'
import CompleteProfileContent from './components/complete-profile-content'

export default function CompleteProfilePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CompleteProfileContent />
    </Suspense>
  )
}
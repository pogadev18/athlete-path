import { rateLimitByIp } from '@/lib/limiter'
import { verifyEmailUseCase } from '@/use-cases/users'
import { getUser, updateUser } from '@/data-access/users'

export const dynamic = 'force-dynamic'

export async function GET(request: Request): Promise<Response> {
  try {
    await rateLimitByIp({ key: 'verify-email', limit: 5, window: 60000 })

    const url = new URL(request.url)
    const token = url.searchParams.get('token')

    if (!token) {
      return new Response(null, {
        status: 302,
        headers: {
          Location: '/sign-in'
        }
      })
    }

    const userId = await verifyEmailUseCase(token)
    const user = await getUser(userId)

    // Update profile completion step for athletes
    if (user?.role === 'athlete' && user.profileCompletionStep === 'email_verification') {
      await updateUser(userId, {
        profileCompletionStep: 'profile_completion'
      })
    }

    // Redirect based on user role and profile completion
    let redirectUrl = '/verify-success'
    
    if (user?.role === 'athlete') {
      // If athlete hasn't completed profile, redirect to complete profile
      if (!user.fullName || !user.dateOfBirth || !user.phone || !user.sport || !user.city) {
        redirectUrl = '/sign-up/athlete/complete-profile'
      } else {
        redirectUrl = '/dashboard/athlete'
      }
    }

    return new Response(null, {
      status: 302,
      headers: {
        Location: redirectUrl
      }
    })
  } catch (err) {
    console.error(err)
    return new Response(null, {
      status: 302,
      headers: {
        Location: '/sign-in'
      }
    })
  }
}

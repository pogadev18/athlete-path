import { NextRequest } from 'next/server'
import { sendEmail } from '@/lib/send-email'
import CampaignCompletedEmail from '@/emails/campaign-completed'
import CampaignExpiredEmail from '@/emails/campaign-expired'

export async function POST(request: NextRequest) {
  // Only allow in development
  if (process.env.NODE_ENV !== 'development') {
    return new Response('Not available in production', { status: 403 })
  }

  try {
    const body = await request.json()
    const { emailType, testEmail } = body

    if (!testEmail) {
      return new Response('testEmail is required', { status: 400 })
    }

    if (emailType === 'completed') {
      // Test completed campaign email
      await sendEmail({
        email: testEmail,
        subject: 'TEST: Felicitări! Campania ta "Test Campaign" a fost finalizată cu succes!',
        body: CampaignCompletedEmail({
          athleteId: 123,
          athleteName: 'Test Athlete',
          campaignTitle: 'Test Campaign - Participare la Campionatul European',
          campaignId: 'test-campaign-123',
          totalRaisedAmount: 5000,
          supportersCount: 42
        })
      })

      return Response.json({ 
        success: true, 
        message: `Completed campaign test email sent to ${testEmail}` 
      })

    } else if (emailType === 'expired') {
      // Test expired campaign email
      await sendEmail({
        email: testEmail,
        subject: 'TEST: Campania ta "Test Campaign" s-a încheiat',
        body: CampaignExpiredEmail({
          athleteId: 123,
          athleteName: 'Test Athlete',
          campaignTitle: 'Test Campaign - Participare la Campionatul European',
          campaignId: 'test-campaign-123',
          totalRaisedAmount: 3500,
          targetAmount: 5000,
          supportersCount: 28,
          progressPercentage: 70
        })
      })

      return Response.json({ 
        success: true, 
        message: `Expired campaign test email sent to ${testEmail}` 
      })

    } else {
      return new Response('emailType must be "completed" or "expired"', { status: 400 })
    }

  } catch (error) {
    console.error('Error sending test email:', error)
    return new Response(
      JSON.stringify({ 
        error: 'Failed to send test email', 
        message: error instanceof Error ? error.message : 'Unknown error' 
      }), 
      { status: 500 }
    )
  }
}

export async function GET() {
  return Response.json({ 
    message: 'Test campaign email endpoint. Use POST with { "emailType": "completed|expired", "testEmail": "your@email.com" }' 
  })
}
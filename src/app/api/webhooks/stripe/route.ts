import { env } from '@/env'
import { stripe } from '@/lib/stripe'
import { headers } from 'next/headers'
import type Stripe from 'stripe'
// import { createSubscriptionUseCase, updateSubscriptionUseCase } from '@/use-cases/subscriptions'
import { revalidatePath, revalidateTag } from 'next/cache'

export async function POST(req: Request) {
  const body = await req.text()
  const signature = headers().get('Stripe-Signature') as string

  if (!signature) {
    console.error('No Stripe signature found in headers')
    return new Response('Webhook Error: No Stripe signature found in headers', { status: 400 })
  }

  let event: Stripe.Event

  try {
    // Important: Pass the raw body text exactly as received
    event = stripe.webhooks.constructEvent(body, signature, env.STRIPE_WEBHOOK_SECRET)
  } catch (error) {
    return new Response(`Webhook Error: ${error instanceof Error ? error.message : 'Unknown error'}`, { status: 400 })
  }

  try {
    switch (event.type) {
      // Handle successful payments for campaign donations
      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent
        const campaignId = paymentIntent.metadata?.campaignId
        const athleteName = paymentIntent.metadata?.athleteName

        if (campaignId) {
          console.log(`🎉 Payment succeeded for campaign: ${campaignId}, athlete: ${athleteName || 'Unknown'}`)
          console.log(`💰 Amount: ${paymentIntent.amount / 100} ${paymentIntent.currency.toUpperCase()}`)

          // Invalidate any cached data for this campaign to refresh the UI
          // revalidatePath(`/campaign/${campaignId}`)
          // revalidatePath(`/`)
          revalidateTag(`campaign-progress`)
        }
        break
      }

      // Handle checkout session completed
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        const campaignId = session.metadata?.campaignId

        if (campaignId) {
          console.log(`✅ Checkout completed for campaign: ${campaignId}`)
          // revalidatePath(`/campaign/${campaignId}`)
          // revalidatePath(`/`)
          revalidateTag(`campaign-progress`)
        }

        if (
          (session.payment_intent && session.customer_details && session.customer_details.email) ||
          session.customer_email
        ) {
          try {
            console.log('📧 Syncing receipt_email to PaymentIntent:', session.customer_email)
            const email = session.customer_details?.email || session.customer_email

            await stripe.paymentIntents.update(session.payment_intent as string, {
              receipt_email: email
            })
            revalidatePath(`/campaign/${campaignId}`)
            revalidatePath(`/`)
          } catch (err) {
            console.error('❌ Failed to update PaymentIntent with receipt_email:', err)
          }
        }

        break
      }

      // Keep your existing subscription handling code commented for future use
      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        // TODO: uncomment once we have subscriptions and users to login
        // if (event.type === 'checkout.session.completed') {
        //   const session = event.data.object as Stripe.Checkout.Session
        //   const subscription = await stripe.subscriptions.retrieve(session.subscription as string)

        //   console.log('stripe subscription!!', subscription)

        //   await createSubscriptionUseCase({
        //     userId: parseInt(session.metadata!.userId),
        //     stripeSubscriptionId: subscription.id,
        //     stripeCustomerId: subscription.customer as string,
        //     stripePriceId: subscription.items.data[0]?.price.id,
        //     stripeCurrentPeriodEnd: new Date(subscription.current_period_end * 1000)
        //   })
        // } else if (['customer.subscription.created', 'customer.subscription.updated'].includes(event.type)) {
        //   const subscription = event.data.object as Stripe.Subscription
        //   // if this fails due to race conditions where checkout.session.completed was not fired first, stripe will retry
        //   await updateSubscriptionUseCase({`
        //     stripePriceId: subscription.items.data[0]?.price.id,
        //     stripeSubscriptionId: subscription.id,
        //     stripeCurrentPeriodEnd: new Date(subscription.current_period_end * 1000)
        //   })
        // }
        break
      }
    }

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error(`Error processing webhook event ${event.type}:`, error)

    // Still return 200 to prevent Stripe from retrying
    return new Response(JSON.stringify({ received: true, error: 'Processing error' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}

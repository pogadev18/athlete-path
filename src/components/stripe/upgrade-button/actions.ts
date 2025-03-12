'use server'

import { getUser } from '@/data-access/users'
import { env } from '@/env'
import { authenticatedAction, unauthenticatedAction } from '@/lib/safe-action'
import { stripe } from '@/lib/stripe'
import { PublicError } from '@/use-cases/errors'
import { redirect } from 'next/navigation'
import { z } from 'zod'

const schema = z.object({
  priceId: z.union([
    z.literal(env.NEXT_PUBLIC_PRICE_ID_SUPORTER),
    z.literal(env.NEXT_PUBLIC_PRICE_ID_SUPER_FAN),
    z.literal(env.NEXT_PUBLIC_PRICE_ID_CAMPION)
  ])
})

const campaignSchema = z.object({
  priceId: z.union([
    z.literal(env.NEXT_PUBLIC_PRICE_ID_SUPORTER),
    z.literal(env.NEXT_PUBLIC_PRICE_ID_SUPER_FAN),
    z.literal(env.NEXT_PUBLIC_PRICE_ID_CAMPION)
  ]),
  athleteName: z.string()
})

export const generateStripeSessionAction = authenticatedAction
  .createServerAction()
  .input(schema)
  .handler(async ({ input: { priceId }, ctx: { user } }) => {
    const fullUser = await getUser(user.id)

    if (!fullUser) {
      throw new PublicError('no user found')
    }

    const email = fullUser.email
    const userId = user.id

    if (!userId) {
      throw new PublicError('no user id found')
    }

    const stripeSession = await stripe.checkout.sessions.create({
      success_url: `${env.HOST_NAME}/success`,
      cancel_url: `${env.HOST_NAME}/cancel`,
      payment_method_types: ['card'],
      customer_email: email ? email : undefined,
      mode: 'subscription',
      line_items: [
        {
          price: priceId,
          quantity: 1
        }
      ],
      metadata: {
        userId
      }
    })

    redirect(stripeSession.url!)
  })

export const generateStripeActionForCampaign = unauthenticatedAction
  .createServerAction()
  .input(campaignSchema)
  .handler(async ({ input: { priceId, athleteName } }) => {
    if (!priceId && !athleteName) {
      throw new PublicError('No priceId and athleteName found')
    }

    const stripeSession = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          price: priceId,
          quantity: 1
        }
      ],
      payment_method_types: ['card'],
      success_url: `${env.HOST_NAME}/success`,
      cancel_url: `${env.HOST_NAME}/#athletes`,
      payment_intent_data: {
        metadata: {
          athleteName
        }
      },
      metadata: {
        athleteName
      }
    })

    redirect(stripeSession.url!)
  })

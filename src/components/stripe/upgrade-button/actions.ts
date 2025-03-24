'use server'
import { isRedirectError } from 'next/dist/client/components/redirect'

import { getUser } from '@/data-access/users'
import { env } from '@/env'
import { authenticatedAction, unauthenticatedAction } from '@/lib/safe-action'
import { stripe } from '@/lib/stripe'
import { PublicError } from '@/use-cases/errors'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import { getAmountInCentsFromPriceId, getPackageNameFromPriceId } from '@/util/stripe/price-id-utilities'

const schema = z.object({
  priceId: z.union([
    z.literal(env.NEXT_PUBLIC_PRICE_ID_SUPORTER),
    z.literal(env.NEXT_PUBLIC_PRICE_ID_SUPER_FAN),
    z.literal(env.NEXT_PUBLIC_PRICE_ID_CAMPION)
  ])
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

const campaignSchema = z
  .object({
    priceId: z
      .union([
        z.literal(env.NEXT_PUBLIC_PRICE_ID_SUPORTER),
        z.literal(env.NEXT_PUBLIC_PRICE_ID_SUPER_FAN),
        z.literal(env.NEXT_PUBLIC_PRICE_ID_CAMPION),
        z.string().optional()
      ])
      .optional(),
    athleteName: z.string(),
    customAmount: z.string().optional(),
    campaignId: z.string()
  })
  .refine(
    (data) => {
      // Either priceId or customAmount must be provided
      return !!data.priceId || !!data.customAmount
    },
    {
      message: 'You need to provide either priceId or customAmount',
      path: ['customAmount']
    }
  )

export const generateStripeActionForCampaign = unauthenticatedAction
  .createServerAction()
  .input(campaignSchema)
  .handler(async ({ input: { priceId, athleteName, customAmount, campaignId } }) => {
    console.log('🔍 Server Action Started:', { priceId, athleteName, customAmount })

    if (!athleteName) {
      console.error('❌ Missing athlete name')
      throw new PublicError('Athlete name is required')
    }

    if (!priceId && !customAmount) {
      console.error('❌ Missing both priceId and customAmount')
      throw new PublicError('Select a package or enter a custom amount')
    }

    let checkoutUrl: string
    try {
      let lineItems

      console.log('✅ Initial validation passed')

      // Determine which path to take (predefined or custom)
      if (priceId && (!customAmount || customAmount === '0')) {
        console.log('🔹 Using predefined package with priceId:', priceId)
        const packageName = getPackageNameFromPriceId(priceId)
        const amountInCents = getAmountInCentsFromPriceId(priceId)

        // Use predefined product with fixed price
        lineItems = [
          {
            price_data: {
              currency: 'eur',
              product_data: {
                name: packageName,
                description: `Susținere pentru ${athleteName}`
              },
              unit_amount: amountInCents
            },
            quantity: 1
          }
        ]
        console.log('✅ Created line items for predefined package:', lineItems)
      } else if (customAmount) {
        console.log('🔹 Using custom amount:', customAmount)

        // Handle custom amount
        const amountInCents = Math.round(parseFloat(customAmount) * 100)
        console.log('🔹 Amount in cents:', amountInCents)

        if (isNaN(amountInCents) || amountInCents <= 0) {
          console.error('❌ Invalid amount value:', amountInCents)
          throw new PublicError('The custom amount is invalid')
        }

        // Determine product name based on amount
        let productName = 'Susținere personalizată'

        // Check if the amount matches any of our predefined packages
        if (amountInCents === 1000) {
          productName = 'Suporter'
          console.log('🔹 Amount matches Suporter package')
        } else if (amountInCents === 3000) {
          productName = 'Super Fan'
          console.log('🔹 Amount matches Super Fan package')
        } else if (amountInCents === 5000) {
          productName = 'Campion'
          console.log('🔹 Amount matches Campion package')
        } else {
          console.log('🔹 Using truly custom amount with no package match')
        }

        lineItems = [
          {
            price_data: {
              currency: 'eur',
              product_data: {
                name: productName,
                description: `Susținere pentru ${athleteName}`
              },
              unit_amount: amountInCents
            },
            quantity: 1
          }
        ]

        console.log('✅ Created line items for custom amount:', JSON.stringify(lineItems, null, 2))
      }

      console.log('🔄 Creating Stripe checkout session...')

      const sessionConfig = {
        mode: 'payment',
        line_items: lineItems,
        payment_method_types: ['card'],
        success_url: `${env.HOST_NAME}/success?payment_success&athleteName=${athleteName}`,
        cancel_url: `${env.HOST_NAME}/#athletes`,
        custom_fields: [
          {
            key: 'subscribed_to_newsletter',
            label: {
              type: 'custom',
              custom: 'Vrei să rămâi la curent cu progresul sportivului?'
            },
            type: 'dropdown',
            dropdown: {
              default_value: 'yes',
              options: [
                { label: 'Da', value: 'yes' },
                { label: 'Nu', value: 'no' }
              ]
            },
            optional: true
          }
        ],
        payment_intent_data: {
          metadata: {
            athleteName,
            customAmount: customAmount || undefined,
            campaignId
          }
        },
        metadata: {
          athleteName,
          customAmount: customAmount || undefined,
          campaignId
        }
      }

      console.log('🔄 Session configuration:', JSON.stringify(sessionConfig, null, 2))

      // @ts-ignore
      const stripeSession = await stripe.checkout.sessions.create(sessionConfig)

      console.log('✅ Stripe session created successfully:', {
        sessionId: stripeSession.id,
        url: stripeSession.url
      })

      console.log('🔄 Redirecting to Stripe checkout...')
      checkoutUrl = stripeSession.url!
    } catch (error) {
      console.error('❌ Stripe session error:', error)

      if (isRedirectError(error)) {
        console.error('❌ Redirect error:', error)
        throw new PublicError('We could not redirect you to the payment page. Please try again.')
      }

      // Log additional details about the error
      if (error instanceof Error) {
        console.error('❌ Error message:', error.message)
        console.error('❌ Error stack:', error.stack)

        // If it's a Stripe error, it might have additional details
        if ('type' in error) {
          console.error('❌ Stripe error type:', (error as any).type)
        }
        if ('code' in error) {
          console.error('❌ Stripe error code:', (error as any).code)
        }
      }

      throw new PublicError('We could not create the payment session. Please try again.')
    }

    redirect(checkoutUrl)
  })

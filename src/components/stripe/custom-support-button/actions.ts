'use server'

import { isRedirectError } from 'next/dist/client/components/redirect'

import { env } from '@/env'
import { unauthenticatedAction } from '@/lib/safe-action'
import { stripe } from '@/lib/stripe'
import { PublicError } from '@/use-cases/errors'
import { redirect } from 'next/navigation'
import { z } from 'zod'

const campaignSchema = z
  .object({
    customAmount: z.string()
  })
  .refine(
    (data) => {
      // Either priceId or customAmount must be provided
      return !!data.customAmount
    },
    {
      message: 'You need to provide a customAmount',
      path: ['customAmount']
    }
  )

export const generateStripeActionForCustomSupport = unauthenticatedAction
  .createServerAction()
  .input(campaignSchema)
  .handler(async ({ input: { customAmount } }) => {
    console.log('🔍 Server Action Started:', { customAmount })

    if (!customAmount) {
      console.error('❌ Missing both priceId and customAmount')
      throw new PublicError('Select a package or enter a custom amount')
    }

    let checkoutUrl: string
    try {
      let lineItems

      console.log('✅ Initial validation passed')

      console.log('🔹 Using custom amount:', customAmount)

      // Handle custom amount
      const amountInCents = Math.round(parseFloat(customAmount) * 100)
      console.log('🔹 Amount in cents:', amountInCents)

      if (isNaN(amountInCents) || amountInCents <= 0) {
        console.error('❌ Invalid amount value:', amountInCents)
        throw new PublicError('The custom amount is invalid')
      }

      // Determine product name based on amount
      const productName = 'Susținere Athlete Path'

      lineItems = [
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: productName,
              description: 'Contribuția ta ajută la construirea primei platforme de crowdfunding sportiv din România'
            },
            unit_amount: amountInCents
          },
          quantity: 1
        }
      ]

      console.log('✅ Created line items for custom amount:', JSON.stringify(lineItems, null, 2))

      console.log('🔄 Creating Stripe checkout session...')

      const sessionConfig = {
        mode: 'payment',
        line_items: lineItems,
        invoice_creation: {
          enabled: true,
          invoice_data: {
            description: `${productName}`
          }
        },
        payment_method_types: ['card'],
        success_url: `${env.HOST_NAME}/success-custom-support?payment_success=true`,
        cancel_url: `${env.HOST_NAME}/suport`,
        consent_collection: {
          terms_of_service: 'required'
        },
        custom_text: {
          terms_of_service_acceptance: {
            message:
              'Confirm că am citit și sunt de acord cu [Termenii și Condițiile](https://athletepath.pro/terms-of-service) platformei și că am luat la cunoștință [Politica](https://athletepath.pro/privacy) privind protecția datelor cu caracter personal.'
          }
        },
        custom_fields: [
          {
            key: 'subscribed_to_newsletter',
            label: {
              type: 'custom',
              custom: 'Vrei să rămâi la curent cu Athlete Path?'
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
          },
          {
            key: 'address_county',
            label: {
              type: 'custom',
              custom: 'Județ'
            },
            type: 'text'
          },
          {
            key: 'address_city',
            label: {
              type: 'custom',
              custom: 'Oraș'
            },
            type: 'text'
          }
        ],
        payment_intent_data: {
          metadata: {
            info: 'Sustinere platforma',
            customAmount: customAmount || undefined
          }
        },
        metadata: {
          info: 'Sustinere platforma',
          customAmount: customAmount || undefined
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

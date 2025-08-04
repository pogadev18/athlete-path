import { createEnv } from '@t3-oss/env-nextjs'
import { z } from 'zod'

export const env = createEnv({
  server: {
    DATABASE_URL: z.string().min(1),
    NODE_ENV: z.string().optional(),
    GOOGLE_CLIENT_ID: z.string().min(1),
    GOOGLE_CLIENT_SECRET: z.string().min(1),
    STRIPE_API_KEY: z.string().min(1),
    STRIPE_WEBHOOK_SECRET: z.string().min(1),
    HOST_NAME: z.string().min(1),
    EMAIL_FROM: z.string().min(1),
    EMAIL_SERVER_HOST: z.string().min(1),
    EMAIL_SERVER_PORT: z.string().min(1),
    EMAIL_SERVER_USER: z.string().min(1),
    EMAIL_SERVER_PASSWORD: z.string().min(1),
    CLOUDFLARE_ACCOUNT_ID: z.string().min(1),
    CLOUDFLARE_ACCESS_KEY_ID: z.string().min(1),
    CLOUDFLARE_SECRET_ACCESS_KEY: z.string().min(1),
    CLOUDFLARE_BUCKET_NAME: z.string().min(1),
    RESEND_AUDIENCE_ID: z.string().min(1),
    ADMIN_SECRET_PATH: z.string().min(1)
  },
  client: {
    NEXT_PUBLIC_STRIPE_KEY: z.string().min(1),
    NEXT_PUBLIC_POSTHOG_KEY: z.string().min(1),
    NEXT_PUBLIC_POSTHOG_HOST: z.string().min(1),
    NEXT_PUBLIC_POSTHOG_TEST_MODE: z.string().optional(),
    NEXT_PUBLIC_PRICE_ID_SUPORTER: z.string().min(1),
    NEXT_PUBLIC_PRICE_ID_SUPER_FAN: z.string().min(1),
    NEXT_PUBLIC_PRICE_ID_CAMPION: z.string().min(1),
    NEXT_PUBLIC_STRIPE_MANAGE_URL: z.string().min(1),
    NEXT_PUBLIC_APP_ENV: z.enum(['local', 'development', 'production'], {
      required_error: 'NEXT_PUBLIC_APP_ENV must be one of "local", "development", or "production"'
    }),
    NEXT_PUBLIC_R2_ASSETS_BASE_URL: z.string().min(1),
    NEXT_PUBLIC_DISABLE_CAMPAIGN_DATE_VALIDATION: z.string().optional()
  },
  runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
    DATABASE_URL: process.env.DATABASE_URL,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    STRIPE_API_KEY: process.env.STRIPE_API_KEY,
    STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
    NEXT_PUBLIC_PRICE_ID_SUPORTER: process.env.NEXT_PUBLIC_PRICE_ID_SUPORTER,
    NEXT_PUBLIC_PRICE_ID_SUPER_FAN: process.env.NEXT_PUBLIC_PRICE_ID_SUPER_FAN,
    NEXT_PUBLIC_PRICE_ID_CAMPION: process.env.NEXT_PUBLIC_PRICE_ID_CAMPION,
    NEXT_PUBLIC_STRIPE_KEY: process.env.NEXT_PUBLIC_STRIPE_KEY,
    HOST_NAME: process.env.HOST_NAME,
    EMAIL_SERVER_PASSWORD: process.env.EMAIL_SERVER_PASSWORD,
    EMAIL_FROM: process.env.EMAIL_FROM,
    EMAIL_SERVER_HOST: process.env.EMAIL_SERVER_HOST,
    EMAIL_SERVER_PORT: process.env.EMAIL_SERVER_PORT,
    EMAIL_SERVER_USER: process.env.EMAIL_SERVER_USER,
    CLOUDFLARE_ACCOUNT_ID: process.env.CLOUDFLARE_ACCOUNT_ID,
    CLOUDFLARE_ACCESS_KEY_ID: process.env.CLOUDFLARE_ACCESS_KEY_ID,
    CLOUDFLARE_SECRET_ACCESS_KEY: process.env.CLOUDFLARE_SECRET_ACCESS_KEY,
    CLOUDFLARE_BUCKET_NAME: process.env.CLOUDFLARE_BUCKET_NAME,
    RESEND_AUDIENCE_ID: process.env.RESEND_AUDIENCE_ID,
    ADMIN_SECRET_PATH: process.env.ADMIN_SECRET_PATH,
    NEXT_PUBLIC_POSTHOG_KEY: process.env.NEXT_PUBLIC_POSTHOG_KEY,
    NEXT_PUBLIC_POSTHOG_HOST: process.env.NEXT_PUBLIC_POSTHOG_HOST,
    NEXT_PUBLIC_POSTHOG_TEST_MODE: process.env.NEXT_PUBLIC_POSTHOG_TEST_MODE,
    NEXT_PUBLIC_STRIPE_MANAGE_URL: process.env.NEXT_PUBLIC_STRIPE_MANAGE_URL,
    NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
    NEXT_PUBLIC_R2_ASSETS_BASE_URL: process.env.NEXT_PUBLIC_R2_ASSETS_BASE_URL,
    NEXT_PUBLIC_DISABLE_CAMPAIGN_DATE_VALIDATION: process.env.NEXT_PUBLIC_DISABLE_CAMPAIGN_DATE_VALIDATION
  }
})

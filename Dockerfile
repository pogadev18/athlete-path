FROM node:20-slim AS base

FROM base AS builder

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

ARG DATABASE_URL
ARG HOST_NAME
ARG GOOGLE_CLIENT_ID
ARG GOOGLE_CLIENT_SECRET
ARG STRIPE_API_KEY
ARG STRIPE_WEBHOOK_SECRET
ARG NEXT_PUBLIC_STRIPE_KEY
ARG NEXT_PUBLIC_STRIPE_MANAGE_URL
ARG NEXT_PUBLIC_PRICE_ID_SUPORTER
ARG NEXT_PUBLIC_PRICE_ID_SUPER_FAN
ARG NEXT_PUBLIC_PRICE_ID_CAMPION
ARG NEXT_PUBLIC_PRICE_ID_BASIC
ARG NEXT_PUBLIC_PRICE_ID_PREMIUM
ARG NEXT_PUBLIC_UPCOMING_CAMPAIGN_THRESHOLD_DAYS
ARG NEXT_PUBLIC_R2_ASSETS_BASE_URL
ARG EMAIL_SERVER_USER
ARG EMAIL_SERVER_PASSWORD
ARG EMAIL_SERVER_HOST
ARG EMAIL_SERVER_PORT
ARG EMAIL_FROM
ARG RESEND_AUDIENCE_ID
ARG CLOUDFLARE_ACCOUNT_ID
ARG CLOUDFLARE_ACCESS_KEY_ID
ARG CLOUDFLARE_SECRET_ACCESS_KEY
ARG ADMIN_SECRET_PATH
ARG CLOUDFLARE_BUCKET_NAME
ARG NEXT_PUBLIC_POSTHOG_KEY
ARG NEXT_PUBLIC_POSTHOG_HOST
ARG NEXT_PUBLIC_APP_ENV

RUN npm run build

FROM base AS runner
WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/package-lock.json ./package-lock.json

RUN mkdir .next
RUN chown nextjs:nodejs .next

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/drizzle ./drizzle

COPY --from=builder --chown=nextjs:nodejs /app/src ./src
COPY --from=builder --chown=nextjs:nodejs /app/run.sh ./run.sh

# Make run.sh executable
RUN chmod +x ./run.sh

# Install dependencies needed for migrations
RUN npm ci --omit=dev

WORKDIR /app

USER nextjs

EXPOSE 3000
ENV PORT=3000

CMD ["./run.sh"]

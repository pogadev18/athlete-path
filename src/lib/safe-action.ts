import { env } from '@/env'
import { rateLimitByKey } from '@/lib/limiter'
import { assertAuthenticated } from '@/lib/session'
import { assertAdmin } from '@/lib/admin'
import { PublicError } from '@/use-cases/errors'
import { createServerActionProcedure } from 'zsa'

function shapeErrors({ err }: any) {
  const isAllowedError = err instanceof PublicError

  // let's all errors pass through to the UI so debugging locally is easier
  const isDev = env.NODE_ENV === 'development'

  if (isAllowedError || isDev) {
    console.error(err)
    return {
      code: err.code ?? 'ERROR',
      message: `${!isAllowedError && isDev ? 'DEV ONLY ENABLED - ' : ''}${err.message}`
    }
  } else {
    return {
      code: 'ERROR',
      message: err.message || 'Something went wrong'
    }
  }
}

// this can be used for actions that require authentication
export const authenticatedAction = createServerActionProcedure()
  .experimental_shapeError(shapeErrors)
  .handler(async () => {
    const user = await assertAuthenticated()

    await rateLimitByKey({
      // this rate limit is global, so if a user tries to do multiple requests for different actions,
      // it will be rate limited
      key: `${user.id}-global`,
      limit: 10, // 10 requests
      window: 10000 // per 10 seconds
    })
    return { user }
  })

// this can be used for actions that don't require authentication
export const unauthenticatedAction = createServerActionProcedure()
  .experimental_shapeError(shapeErrors)
  // the handler is like a middleware where you can run some logic before the actuall action starts
  .handler(async () => {
    // so in this context, we are just rate limiting the action
    await rateLimitByKey({
      key: `unauthenticated-global`,
      limit: 10,
      window: 10000
    })
  })

// alias for backwards compatibility
export const publicAction = unauthenticatedAction

// this can be used for actions that require admin authentication
export const adminAction = createServerActionProcedure()
  .experimental_shapeError(shapeErrors)
  .handler(async () => {
    const user = await assertAdmin()

    await rateLimitByKey({
      key: `${user.id}-admin`,
      limit: 30,
      window: 60000 // 1 minute
    })

    return { user }
  })

import { relations, sql } from 'drizzle-orm'
import { boolean, index, integer, pgEnum, pgTable, serial, text, timestamp, uniqueIndex } from 'drizzle-orm/pg-core'

export const roleEnum = pgEnum('role', ['member', 'admin'])
export const accountTypeEnum = pgEnum('type', ['email', 'google', 'github'])

/**
 * Table for storing VTS psychological assessment waiting list signups
 * Captures email, phone, and consent information for potential customers
 */
export const vtsWaitingList = pgTable(
  'ap_vts_waiting_list',
  {
    id: serial('id').primaryKey(),

    // Contact information
    email: text('email').notNull(),
    phoneNumber: text('phone_number'), // Optional field

    // Consent and legal
    agreedToTerms: boolean('agreed_to_terms').notNull().default(false),

    // Marketing preferences
    preferredContact: text('preferred_contact').default('email'), // 'email', 'phone', or 'both'

    // Timestamps
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow()
  },
(table) => {
    return {
      // Create unique index on email to prevent duplicates
      emailIdx: uniqueIndex('vts_waiting_list_email_idx').on(table.email),
      // Index for date-based queries
      createdAtIdx: index('vts_waiting_list_created_at_idx').on(table.createdAt)
    }
  }
)

/**
 * Table for storing campaign payment data from Stripe webhooks
 * This eliminates the need to query Stripe API repeatedly for campaign statistics
 */
export const campaignPayments = pgTable(
  'ap_campaign_payments',
  {
    id: serial('id').primaryKey(),

    // Campaign and payment identification
    campaignId: text('campaign_id').notNull(),
    paymentIntentId: text('payment_intent_id').notNull().unique(),

    // Payment details
    amountCents: integer('amount_cents').notNull(), // Amount in cents (Stripe format)
    customAmount: boolean('custom_amount').default(false), // Whether this was a custom amount
    currency: text('currency').notNull().default('eur'),

    // Athlete and supporter information
    athleteName: text('athlete_name').notNull(),
    customerEmail: text('customer_email'),
    subscribedToNewsletter: boolean('subscribed_to_newsletter').default(false),

    // Timestamps
    paidAt: timestamp('paid_at').notNull().defaultNow(),
    createdAt: timestamp('created_at').notNull().defaultNow()
  },
  (table) => {
    return {
      // Create an index for faster campaign-based queries
      campaignIdx: uniqueIndex('campaign_idx').on(table.campaignId, table.paymentIntentId)
    }
  }
)

export const users = pgTable('ap_user', {
  id: serial('id').primaryKey(),
  email: text('email').unique(),
  emailVerified: timestamp('emailVerified', { mode: 'date' })
})

export const accounts = pgTable(
  'ap_accounts',
  {
    id: serial('id').primaryKey(),
    userId: serial('userId')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    accountType: accountTypeEnum('accountType').notNull(),
    googleId: text('googleId').unique(),
    password: text('password'),
    salt: text('salt')
  },
  (table) => ({
    userIdAccountTypeIdx: index('user_id_account_type_idx').on(table.userId, table.accountType)
  })
)

// CAN BE REMOVED
export const magicLinks = pgTable(
  'ap_magic_links',
  {
    id: serial('id').primaryKey(),
    email: text('email').notNull().unique(),
    token: text('token'),
    tokenExpiresAt: timestamp('tokenExpiresAt', { mode: 'date' })
  },
  (table) => ({
    tokenIdx: index('magic_links_token_idx').on(table.token)
  })
)

export const resetTokens = pgTable(
  'ap_reset_tokens',
  {
    id: serial('id').primaryKey(),
    userId: serial('userId')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' })
      .unique(),
    token: text('token'),
    tokenExpiresAt: timestamp('tokenExpiresAt', { mode: 'date' })
  },
  (table) => ({
    tokenIdx: index('reset_tokens_token_idx').on(table.token)
  })
)

export const verifyEmailTokens = pgTable(
  'ap_verify_email_tokens',
  {
    id: serial('id').primaryKey(),
    userId: serial('userId')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' })
      .unique(),
    token: text('token'),
    tokenExpiresAt: timestamp('tokenExpiresAt', { mode: 'date' })
  },
  (table) => ({
    tokenIdx: index('verify_email_tokens_token_idx').on(table.token)
  })
)

export const profiles = pgTable('ap_profile', {
  id: serial('id').primaryKey(),
  userId: serial('userId')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' })
    .unique(),
  displayName: text('displayName'),
  imageId: text('imageId'),
  image: text('image'),
  bio: text('bio').notNull().default('')
})

export const sessions = pgTable(
  'ap_session',
  {
    id: text('id').primaryKey(),
    userId: serial('userId')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    expiresAt: timestamp('expires_at', {
      withTimezone: true,
      mode: 'date'
    }).notNull()
  },
  (table) => ({
    userIdIdx: index('sessions_user_id_idx').on(table.userId)
  })
)

export const subscriptions = pgTable(
  'ap_subscriptions',
  {
    id: serial('id').primaryKey(),
    userId: serial('userId')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' })
      .unique(),
    stripeSubscriptionId: text('stripeSubscriptionId').notNull(),
    stripeCustomerId: text('stripeCustomerId').notNull(),
    stripePriceId: text('stripePriceId').notNull(),
    stripeCurrentPeriodEnd: timestamp('expires', { mode: 'date' }).notNull()
  },
  (table) => ({
    stripeSubscriptionIdIdx: index('subscriptions_stripe_subscription_id_idx').on(table.stripeSubscriptionId)
  })
)

export const following = pgTable(
  'ap_following',
  {
    id: serial('id').primaryKey(),
    userId: serial('userId')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    foreignUserId: serial('foreignUserId')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' })
  },
  (table) => ({
    userIdForeignUserIdIdx: index('following_user_id_foreign_user_id_idx').on(table.userId, table.foreignUserId)
  })
)

/**
 * newsletters - although the emails for the newsletter are tracked in Resend, it's beneficial to also track
 * sign ups in my own database in case I decide to move to another email provider.
 * The last thing I'd want is for my email list to get lost due to a
 * third party provider shutting down or dropping my data.
 */
export const newsletters = pgTable('ap_newsletter', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique()
})

// CAN BE REMOVED
export const groups = pgTable(
  'ap_group',
  {
    id: serial('id').primaryKey(),
    userId: serial('userId')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    description: text('description').notNull(),
    isPublic: boolean('isPublic').notNull().default(false),
    bannerId: text('bannerId'),
    info: text('info').default(''),
    youtubeLink: text('youtubeLink').default(''),
    discordLink: text('discordLink').default(''),
    githubLink: text('githubLink').default(''),
    xLink: text('xLink').default('')
  },
  (table) => ({
    userIdIsPublicIdx: index('groups_user_id_is_public_idx').on(table.userId, table.isPublic)
  })
)

export const memberships = pgTable(
  'ap_membership',
  {
    id: serial('id').primaryKey(),
    userId: serial('userId')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    groupId: serial('groupId')
      .notNull()
      .references(() => groups.id, { onDelete: 'cascade' }),
    role: roleEnum('role').default('member')
  },
  (table) => ({
    userIdGroupIdIdx: index('memberships_user_id_group_id_idx').on(table.userId, table.groupId)
  })
)

export const invites = pgTable('ap_invites', {
  id: serial('id').primaryKey(),
  token: text('token')
    .notNull()
    .default(sql`gen_random_uuid()`)
    .unique(),
  tokenExpiresAt: timestamp('tokenExpiresAt', { mode: 'date' }),
  groupId: serial('groupId')
    .notNull()
    .references(() => groups.id, { onDelete: 'cascade' })
})


export const events = pgTable('ap_events', {
  id: serial('id').primaryKey(),
  groupId: serial('groupId')
    .notNull()
    .references(() => groups.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  description: text('description').notNull(),
  imageId: text('imageId'),
  startsOn: timestamp('startsOn', { mode: 'date' }).notNull()
})

export const notifications = pgTable('ap_notifications', {
  id: serial('id').primaryKey(),
  userId: serial('userId')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  groupId: serial('groupId')
    .notNull()
    .references(() => groups.id, { onDelete: 'cascade' }),
  postId: integer('postId'),
  isRead: boolean('isRead').notNull().default(false),
  type: text('type').notNull(),
  message: text('message').notNull(),
  createdOn: timestamp('createdOn', { mode: 'date' }).notNull()
})

export const posts = pgTable('ap_posts', {
  id: serial('id').primaryKey(),
  userId: serial('userId')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  groupId: serial('groupId')
    .notNull()
    .references(() => groups.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  message: text('message').notNull(),
  createdOn: timestamp('createdOn', { mode: 'date' }).notNull()
})

export const reply = pgTable(
  'ap_replies',
  {
    id: serial('id').primaryKey(),
    userId: serial('userId')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    postId: serial('postId')
      .notNull()
      .references(() => posts.id, { onDelete: 'cascade' }),
    groupId: serial('groupId')
      .notNull()
      .references(() => groups.id, { onDelete: 'cascade' }),
    message: text('message').notNull(),
    createdOn: timestamp('createdOn', { mode: 'date' }).notNull()
  },
  (table) => ({
    postIdIdx: index('replies_post_id_idx').on(table.postId)
  })
)

/**
 * RELATIONSHIPS
 *
 * Here you can define drizzle relationships between table which helps improve the type safety
 * in your code.
 */

export const groupRelations = relations(groups, ({ many }) => ({
  memberships: many(memberships)
}))

export const membershipRelations = relations(memberships, ({ one }) => ({
  user: one(users, { fields: [memberships.userId], references: [users.id] }),
  profile: one(profiles, {
    fields: [memberships.userId],
    references: [profiles.userId]
  }),
  group: one(groups, {
    fields: [memberships.groupId],
    references: [groups.id]
  })
}))

export const postsRelationships = relations(posts, ({ one }) => ({
  user: one(users, { fields: [posts.userId], references: [users.id] }),
  group: one(groups, { fields: [posts.groupId], references: [groups.id] })
}))

export const followingRelationship = relations(following, ({ one }) => ({
  foreignProfile: one(profiles, {
    fields: [following.foreignUserId],
    references: [profiles.userId]
  }),
  userProfile: one(profiles, {
    fields: [following.userId],
    references: [profiles.userId]
  })
}))

/**
 * TYPES
 *
 * You can create and export types from your schema to use in your application.
 * This is useful when you need to know the shape of the data you are working with
 * in a component or function.
 */
export type Subscription = typeof subscriptions.$inferSelect
export type Group = typeof groups.$inferSelect
export type NewGroup = typeof groups.$inferInsert
export type Membership = typeof memberships.$inferSelect

export type Event = typeof events.$inferSelect
export type NewEvent = typeof events.$inferInsert

export type User = typeof users.$inferSelect
export type Profile = typeof profiles.$inferSelect

export type Notification = typeof notifications.$inferSelect

export type Post = typeof posts.$inferSelect
export type NewPost = typeof posts.$inferInsert

export type Reply = typeof reply.$inferSelect
export type NewReply = typeof reply.$inferInsert

export type Following = typeof following.$inferSelect

export type GroupId = Group['id']

export type Session = typeof sessions.$inferSelect

export type CampaignPayment = typeof campaignPayments.$inferSelect
export type NewCampaignPayment = typeof campaignPayments.$inferInsert

export type VtsWaitingList = typeof vtsWaitingList.$inferSelect
export type NewVtsWaitingList = typeof vtsWaitingList.$inferInsert

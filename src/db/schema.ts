import { relations, sql } from 'drizzle-orm'
import { boolean, index, integer, jsonb, pgEnum, pgTable, serial, text, timestamp, uniqueIndex } from 'drizzle-orm/pg-core'

export const roleEnum = pgEnum('role', ['member', 'admin'])
export const accountTypeEnum = pgEnum('type', ['email', 'google', 'github'])
export const userRoleEnum = pgEnum('user_role', ['athlete', 'fan'])
export const profileStatusEnum = pgEnum('profile_status', ['email_unverified', 'incomplete', 'pending_approval', 'approved', 'rejected'])
export const mediaTypeEnum = pgEnum('media_type', ['photo', 'video'])
export const uploadStatusEnum = pgEnum('upload_status', ['uploading', 'processing', 'completed', 'failed'])
export const campaignStatusEnum = pgEnum('campaign_status', ['draft', 'pending_approval', 'approved', 'rejected', 'active', 'completed', 'expired'])

/**
 * Table for storing sports categories
 * Used for athlete registration and profile management
 */
export const sports = pgTable(
  'ap_sports',
  {
    id: serial('id').primaryKey(),
    name: text('name').notNull().unique(),
    isActive: boolean('is_active').notNull().default(true),
    createdAt: timestamp('created_at').notNull().defaultNow()
  },
  (table) => ({
    // Unique constraint on name is already handled by .unique() on the column
    // Performance indexes
    nameIdx: uniqueIndex('sports_name_idx').on(table.name),
    isActiveIdx: index('sports_is_active_idx').on(table.isActive)
  })
)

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
 * Main campaigns table for storing athlete fundraising campaigns
 */
export const campaigns = pgTable(
  'ap_campaigns',
  {
    id: serial('id').primaryKey(),
    campaignId: text('campaign_id').notNull().unique(), // e.g., "athlete-slug-c-1"
    userId: serial('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    
    // Campaign details
    title: text('title').notNull(),
    objective: text('objective').notNull(),
    targetAmountCents: integer('target_amount_cents').notNull(), // 30000 to 1000000 (300-10,000 EUR)
    
    // Dates
    startDate: timestamp('start_date', { mode: 'date' }).notNull(),
    endDate: timestamp('end_date', { mode: 'date' }).notNull(),
    
    // Status management
    status: campaignStatusEnum('status').default('draft'),
    isRunning: boolean('is_running').default(false),
    
    // Admin review
    rejectionReason: text('rejection_reason'),
    approvedAt: timestamp('approved_at'),
    approvedBy: integer('approved_by').references(() => users.id),
    
    // Campaign completion
    completedAt: timestamp('completed_at'),
    
    // Metadata
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow()
  },
  (table) => ({
    userIdIdx: index('campaigns_user_id_idx').on(table.userId),
    statusIdx: index('campaigns_status_idx').on(table.status),
    campaignIdIdx: uniqueIndex('campaigns_campaign_id_idx').on(table.campaignId)
  })
)

/**
 * Campaign budget items/needs table
 */
export const campaignNeeds = pgTable(
  'ap_campaign_needs',
  {
    id: serial('id').primaryKey(),
    campaignId: serial('campaign_id')
      .notNull()
      .references(() => campaigns.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    amountCents: integer('amount_cents').notNull(),
    orderIndex: integer('order_index').default(0),
    createdAt: timestamp('created_at').notNull().defaultNow()
  },
  (table) => ({
    campaignIdIdx: index('campaign_needs_campaign_id_idx').on(table.campaignId)
  })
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

    // Donor message support (for enhanced GoFundMe-style experience)
    donorDisplayName: text('donor_display_name'), // Name to show publicly (or "Anonim")
    isAnonymous: boolean('is_anonymous').default(false), // Whether donor wants to remain anonymous
    supportMessage: text('support_message'), // Optional message from donor to athlete
    messageApproved: boolean('message_approved').default(true), // For future moderation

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

export const users = pgTable(
  'ap_user',
  {
    id: serial('id').primaryKey(),
    email: text('email').unique(),
    emailVerified: timestamp('emailVerified', { mode: 'date' }),

    // New fields for athlete registration
    role: userRoleEnum('role').default('fan'),
    dateOfBirth: timestamp('date_of_birth', { mode: 'date' }),
    phone: text('phone'),
    fullName: text('full_name'),
    firstName: text('first_name'),
    lastName: text('last_name'),
    sport: text('sport'),
    country: text('country').default('Romania'),
    city: text('city'),
    clubAffiliation: text('club_affiliation'),
    parentEmail: text('parent_email'),
    parentPhone: text('parent_phone'),
    profileStatus: profileStatusEnum('profile_status').default('incomplete'),
    instagramHandle: text('instagram_handle'),
    
    // Terms acceptance fields
    termsAccepted: boolean('terms_accepted').default(false),
    termsAcceptedAt: timestamp('terms_accepted_at', { mode: 'date' }),
    termsVersion: text('terms_version'),
    
    // Community acceptance fields
    communityAccepted: boolean('community_accepted').default(false),
    communityAcceptedAt: timestamp('community_accepted_at', { mode: 'date' }),
    
    // Consent fields
    parentFirstName: text('parent_first_name'),
    parentLastName: text('parent_last_name'),
    consentAccepted: boolean('consent_accepted').default(false),
    consentAcceptedAt: timestamp('consent_accepted_at', { mode: 'date' }),
    consentSignedBy: text('consent_signed_by'),
    
    // Pending changes tracking fields
    pendingChanges: jsonb('pending_changes').$type<Record<string, any>>(),
    hasPendingChanges: boolean('has_pending_changes').default(false),
    lastChangeDate: timestamp('last_change_date', { mode: 'date' })
  },
  (table) => ({
    // Indexes for performance
    hasPendingChangesIdx: index('idx_ap_user_has_pending_changes').on(table.hasPendingChanges),
    profileStatusPendingIdx: index('idx_ap_user_profile_status_pending').on(table.profileStatus, table.hasPendingChanges),
    termsAcceptedIdx: index('idx_ap_user_terms_accepted').on(table.termsAccepted),
    communityAcceptedIdx: index('idx_ap_user_community_accepted').on(table.communityAccepted),
    consentAcceptedIdx: index('idx_ap_user_consent_accepted').on(table.consentAccepted),
    consentAcceptedAtIdx: index('idx_ap_user_consent_accepted_at').on(table.consentAcceptedAt)
  })
)

/**
 * Table for storing athlete achievements from registration
 * Athletes must provide at least 1 and up to 10 achievements
 */
export const athleteAchievements = pgTable(
  'ap_athlete_achievements',
  {
    id: serial('id').primaryKey(),
    userId: serial('userId')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    competitionName: text('competition_name').notNull(),
    year: integer('year').notNull(),
    category: text('category'),
    place: integer('place'),
    additionalInfo: text('additional_info'),
    createdAt: timestamp('created_at').notNull().defaultNow()
  },
  (table) => ({
    userIdIdx: index('athlete_achievements_user_id_idx').on(table.userId)
  })
)

/**
 * Table for storing athlete media (photos and videos)
 * Used for athlete profile media management and showcasing
 */
export const athleteMedia = pgTable(
  'ap_athlete_media',
  {
    id: serial('id').primaryKey(),
    userId: serial('userId')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    type: mediaTypeEnum('type').notNull(),
    mediaId: text('media_id').notNull().unique(),
    originalFilename: text('original_filename'),
    fileSizeBytes: integer('file_size_bytes'),
    width: integer('width'),
    height: integer('height'),
    durationSeconds: integer('duration_seconds'), // for videos only
    thumbnailId: text('thumbnail_id'), // for video thumbnails
    orderIndex: integer('order_index').default(0),
    uploadStatus: uploadStatusEnum('upload_status').default('uploading'),
    errorMessage: text('error_message'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow()
  },
  (table) => ({
    userIdIdx: index('athlete_media_user_id_idx').on(table.userId),
    orderIdx: index('athlete_media_order_idx').on(table.userId, table.orderIndex)
  })
)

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

export const candyRockets = pgTable(
  'ap_candy_rockets',
  {
    id: serial('id').primaryKey(),
    username: text('username').notNull().unique(),
    passwordHash: text('password_hash').notNull(),
    salt: text('salt').notNull(),
    pinHash: text('pin_hash').notNull(),
    pinSalt: text('pin_salt').notNull(),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    lastLogin: timestamp('last_login'),
    isActive: boolean('is_active').default(true).notNull()
  },
  (table) => ({
    usernameIdx: index('candy_rockets_username_idx').on(table.username),
    isActiveIdx: index('candy_rockets_is_active_idx').on(table.isActive)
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

export const notifications = pgTable('ap_notifications', {
  id: serial('id').primaryKey(),
  userId: serial('userId')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  postId: integer('postId'),
  isRead: boolean('isRead').notNull().default(false),
  type: text('type').notNull(),
  message: text('message').notNull(),
  createdOn: timestamp('createdOn', { mode: 'date' }).notNull()
})

/**
 * RELATIONSHIPS
 *
 * Here you can define drizzle relationships between table which helps improve the type safety
 * in your code.
 */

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

export type User = typeof users.$inferSelect
export type Profile = typeof profiles.$inferSelect

export type Notification = typeof notifications.$inferSelect

export type Following = typeof following.$inferSelect

export type Session = typeof sessions.$inferSelect

export type Campaign = typeof campaigns.$inferSelect
export type NewCampaign = typeof campaigns.$inferInsert

export type CampaignNeed = typeof campaignNeeds.$inferSelect
export type NewCampaignNeed = typeof campaignNeeds.$inferInsert

export type CampaignPayment = typeof campaignPayments.$inferSelect
export type NewCampaignPayment = typeof campaignPayments.$inferInsert

export type VtsWaitingList = typeof vtsWaitingList.$inferSelect
export type NewVtsWaitingList = typeof vtsWaitingList.$inferInsert

export type AthleteAchievement = typeof athleteAchievements.$inferSelect
export type NewAthleteAchievement = typeof athleteAchievements.$inferInsert

export type AthleteMedia = typeof athleteMedia.$inferSelect
export type NewAthleteMedia = typeof athleteMedia.$inferInsert

/**
 * Table for storing athlete story answers
 * Part of the story building system where athletes answer questions about their journey
 */
export const athleteStoryAnswers = pgTable(
  'ap_athlete_story_answers',
  {
    id: serial('id').primaryKey(),
    userId: serial('userId')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    questionId: text('question_id').notNull(),
    categoryId: text('category_id').notNull(),
    answer: text('answer'),
    charCount: integer('char_count').default(0),
    lastUpdated: timestamp('last_updated').notNull().defaultNow(),
    createdAt: timestamp('created_at').notNull().defaultNow()
  },
  (table) => ({
    userIdIdx: index('story_answers_user_id_idx').on(table.userId),
    categoryIdx: index('story_answers_category_idx').on(table.userId, table.categoryId),
    uniqueUserQuestion: uniqueIndex('story_answers_user_question_idx').on(table.userId, table.questionId)
  })
)

export type AthleteStoryAnswer = typeof athleteStoryAnswers.$inferSelect
export type NewAthleteStoryAnswer = typeof athleteStoryAnswers.$inferInsert

/**
 * Table for storing admin profile review actions and rejection reasons
 */
export const profileReviewActions = pgTable(
  'ap_profile_review_actions',
  {
    id: serial('id').primaryKey(),
    userId: serial('userId')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    action: text('action').notNull(), // 'approved' or 'rejected'
    reason: text('reason'), // rejection reason, null for approvals
    reviewedBy: serial('reviewed_by')
      .notNull()
      .references(() => candyRockets.id),
    createdAt: timestamp('created_at').notNull().defaultNow()
  },
  (table) => ({
    userIdIdx: index('profile_review_actions_user_id_idx').on(table.userId),
    reviewedByIdx: index('profile_review_actions_reviewed_by_idx').on(table.reviewedBy)
  })
)

export type ProfileReviewAction = typeof profileReviewActions.$inferSelect
export type NewProfileReviewAction = typeof profileReviewActions.$inferInsert
export type CandyRocket = typeof candyRockets.$inferSelect
export type NewCandyRocket = typeof candyRockets.$inferInsert

export type Sport = typeof sports.$inferSelect
export type NewSport = typeof sports.$inferInsert

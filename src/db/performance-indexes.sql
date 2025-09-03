-- Performance optimization indexes for AthletePath application
-- Run these indexes to improve query performance

-- Composite index for athlete filtering queries
-- This supports the getApprovedAthletesWithCampaignData function
CREATE INDEX CONCURRENTLY IF NOT EXISTS "idx_users_approved_athletes_composite" 
ON "ap_user" ("role", "profile_status", "date_of_birth", "city", "sport") 
WHERE "role" = 'athlete' AND "profile_status" = 'approved';

-- Composite index for campaign queries by user and status
-- This supports getting active/approved campaigns by athlete efficiently
CREATE INDEX CONCURRENTLY IF NOT EXISTS "idx_campaigns_user_status_running" 
ON "ap_campaigns" ("user_id", "status", "is_running", "start_date") 
WHERE "status" IN ('active', 'approved');

-- Index for media queries by user and type
-- This supports getting profile images efficiently
CREATE INDEX CONCURRENTLY IF NOT EXISTS "idx_athlete_media_user_type_status" 
ON "ap_athlete_media" ("user_id", "type", "upload_status", "order_index") 
WHERE "type" = 'photo' AND "upload_status" = 'completed';

-- Composite index for campaign payments by campaign_id
-- This supports the campaign stats queries efficiently
CREATE INDEX CONCURRENTLY IF NOT EXISTS "idx_campaign_payments_stats" 
ON "ap_campaign_payments" ("campaign_id", "amount_cents", "customer_email", "paid_at");

-- Additional index for campaign needs ordering
-- This supports getting campaign needs efficiently
CREATE INDEX CONCURRENTLY IF NOT EXISTS "idx_campaign_needs_campaign_order" 
ON "ap_campaign_needs" ("campaign_id", "order_index", "amount_cents");

-- ANALYZE tables after index creation for better query planning
ANALYZE "ap_user";
ANALYZE "ap_campaigns"; 
ANALYZE "ap_athlete_media";
ANALYZE "ap_campaign_payments";
ANALYZE "ap_campaign_needs";
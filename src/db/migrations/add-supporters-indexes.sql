-- Add indexes for supporter queries performance optimization
-- These indexes will speed up the queries in the supporters data access layer

-- Index for querying payments by campaign_id
CREATE INDEX IF NOT EXISTS idx_campaign_payments_campaign_id ON ap_campaign_payments(campaign_id);

-- Index for querying payments by customer_email (for unique supporter counts)
CREATE INDEX IF NOT EXISTS idx_campaign_payments_customer_email ON ap_campaign_payments(customer_email);

-- Composite index for joining campaigns with payments
CREATE INDEX IF NOT EXISTS idx_campaigns_user_id_campaign_id ON ap_campaigns(user_id, campaign_id);

-- Index for paid_at to speed up time-based queries
CREATE INDEX IF NOT EXISTS idx_campaign_payments_paid_at ON ap_campaign_payments(paid_at);

-- Composite index for campaign_id and paid_at for growth queries
CREATE INDEX IF NOT EXISTS idx_campaign_payments_campaign_paid ON ap_campaign_payments(campaign_id, paid_at);
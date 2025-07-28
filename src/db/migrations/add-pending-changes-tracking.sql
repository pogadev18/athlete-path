-- Add pending changes tracking fields to ap_user table
ALTER TABLE ap_user
ADD COLUMN pending_changes JSONB,
ADD COLUMN has_pending_changes BOOLEAN NOT NULL DEFAULT FALSE,
ADD COLUMN last_change_date TIMESTAMP;

-- Create indexes for performance
CREATE INDEX idx_ap_user_has_pending_changes ON ap_user(has_pending_changes);
CREATE INDEX idx_ap_user_profile_status_pending ON ap_user(profile_status, has_pending_changes) WHERE has_pending_changes = TRUE;

-- Add comment for documentation
COMMENT ON COLUMN ap_user.pending_changes IS 'Stores pending profile changes for approved athletes awaiting admin review';
COMMENT ON COLUMN ap_user.has_pending_changes IS 'Flag indicating if there are pending changes awaiting approval';
COMMENT ON COLUMN ap_user.last_change_date IS 'Timestamp of the last pending change submitted';
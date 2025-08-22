-- Add consent fields to ap_user table
ALTER TABLE ap_user
ADD COLUMN parent_first_name TEXT,
ADD COLUMN parent_last_name TEXT,
ADD COLUMN consent_accepted BOOLEAN NOT NULL DEFAULT FALSE,
ADD COLUMN consent_accepted_at TIMESTAMP,
ADD COLUMN consent_signed_by TEXT;

-- Create indexes for consent fields
CREATE INDEX idx_ap_user_consent_accepted ON ap_user(consent_accepted);
CREATE INDEX idx_ap_user_consent_accepted_at ON ap_user(consent_accepted_at);
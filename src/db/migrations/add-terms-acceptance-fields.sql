-- Add terms acceptance fields to ap_user table
ALTER TABLE ap_user
ADD COLUMN terms_accepted BOOLEAN NOT NULL DEFAULT FALSE,
ADD COLUMN terms_accepted_at TIMESTAMP,
ADD COLUMN terms_version VARCHAR(50);

-- Create index on terms_accepted for faster queries
CREATE INDEX idx_ap_user_terms_accepted ON ap_user(terms_accepted);
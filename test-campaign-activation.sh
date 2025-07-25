#!/bin/bash

# Test script to manually trigger campaign activation
# Run this to test the cron job locally

echo "🚀 Testing campaign activation..."
echo "Time: $(date)"

# Get the CRON_SECRET from your .env file
CRON_SECRET=$(grep CRON_SECRET .env | cut -d '=' -f2- | tr -d '"' | tr -d "'")

if [ -z "$CRON_SECRET" ]; then
  echo "❌ CRON_SECRET not found in .env"
  exit 1
fi

# Make the API call to your local server
response=$(curl -X POST "http://localhost:3000/api/cron/update-campaign-status" \
  -H "Authorization: Bearer $CRON_SECRET" \
  -H "Content-Type: application/json" \
  -w "\n%{http_code}" \
  -s)

# Extract body and status code
body=$(echo "$response" | head -n -1)
status_code=$(echo "$response" | tail -n 1)

echo "Response status: $status_code"
echo "Response body: $body" | jq '.' 2>/dev/null || echo "$body"

if [ "$status_code" -eq 200 ]; then
  echo "✅ Campaign status update completed successfully"
else
  echo "❌ Campaign status update failed with status $status_code"
fi
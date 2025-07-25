#!/bin/bash

# Script to test campaign activation locally
# This provides options to test the future campaign activation

echo "🧪 Campaign Activation Test Tool"
echo "================================"
echo ""
echo "Choose a test method:"
echo "1) Run the cron job (activates all eligible campaigns)"
echo "2) Test specific campaign activation"
echo ""
read -p "Enter your choice (1 or 2): " choice

case $choice in
  1)
    echo ""
    echo "Running cron job to activate all eligible campaigns..."
    ./test-campaign-activation.sh
    ;;
  2)
    echo ""
    read -p "Enter the campaign ID to test: " campaignId
    
    echo ""
    echo "Testing activation for campaign: $campaignId"
    
    # Call the dev endpoint
    response=$(curl -X POST "http://localhost:3000/api/dev/test-campaign-activation" \
      -H "Content-Type: application/json" \
      -d "{\"campaignId\": \"$campaignId\"}" \
      -s)
    
    echo "Response:"
    echo "$response" | jq '.' 2>/dev/null || echo "$response"
    
    echo ""
    echo "Note: Campaign will only activate if:"
    echo "- It has 'approved' status"
    echo "- Its start date is in the past"
    echo "- It's not already running"
    ;;
  *)
    echo "Invalid choice. Please run the script again."
    exit 1
    ;;
esac
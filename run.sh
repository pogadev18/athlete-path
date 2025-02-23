#!/bin/bash -e

# Run the migration from the correct location
npm run db:migrate

# Start the server
node server.js
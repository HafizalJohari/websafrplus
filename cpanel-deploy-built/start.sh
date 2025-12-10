#!/bin/bash

# cPanel Node.js Application Start Script
# This script starts the Next.js application for cPanel deployment

# Set environment variables
export NODE_ENV=production
export PORT=3000

# Navigate to the application directory
cd "$(dirname "$0")"

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install --production
fi

# Build the application if .next doesn't exist
if [ ! -d ".next" ]; then
    echo "Building application..."
    npm run build
fi

# Start the application
echo "Starting application on port $PORT..."
npm start

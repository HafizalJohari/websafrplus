#!/bin/bash

echo "🚀 Starting deployment process..."

# Install dependencies
echo "📦 Installing dependencies..."
npm ci --only=production

# Build the application
echo "🔨 Building application..."
npm run build

# Check if standalone build was created
if [ -f ".next/standalone/server.js" ]; then
    echo "✅ Standalone build created successfully!"
    echo "🌟 To start the application, run:"
    echo "   cd .next/standalone && node server.js"
    echo ""
    echo "   Or use PM2:"
    echo "   pm2 start ecosystem.config.js"
else
    echo "❌ Standalone build not found. Starting with npm start..."
    npm start
fi 
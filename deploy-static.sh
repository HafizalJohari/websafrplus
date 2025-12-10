#!/bin/bash

# Static Export Deployment Script for cPanel
# This script builds and prepares your Next.js app for static hosting

echo "🚀 Starting static export deployment..."

# Clean previous builds
echo "🧹 Cleaning previous builds..."
rm -rf .next out

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build static export
echo "🔨 Building static export..."
npm run build:static

# Create deployment package
echo "📦 Creating deployment package..."
mkdir -p static-deploy
cp -r out/* static-deploy/
cp .htaccess static-deploy/ 2>/dev/null || echo "No .htaccess found"

# Create zip file for easy upload
echo "🗜️ Creating deployment zip..."
zip -r safrplus-static-deploy.zip static-deploy/

echo "✅ Static export ready!"
echo "📁 Upload 'safrplus-static-deploy.zip' to your cPanel public_html directory"
echo "📁 Extract and your site will be live at your domain"
echo ""
echo "💡 Resource usage: ~5-10MB (vs 100MB+ for Node.js server)" 
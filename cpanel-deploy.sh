#!/bin/bash

# cPanel Deployment Script for SafrPlus Website
# This script prepares your Next.js application for cPanel deployment

echo "🚀 Preparing SafrPlus Website for cPanel Deployment..."

# Create deployment directory if it doesn't exist
if [ ! -d "cpanel-deploy" ]; then
    echo "Creating cPanel deployment directory..."
    mkdir -p cpanel-deploy
fi

# Copy necessary files to cPanel deployment directory
echo "📁 Copying application files..."

# Copy app directory
cp -r app cpanel-deploy/

# Copy components directory
cp -r components cpanel-deploy/

# Copy lib directory
cp -r lib cpanel-deploy/

# Copy public directory
cp -r public cpanel-deploy/

# Copy styles directory
cp -r styles cpanel-deploy/

# Copy configuration files
cp next.config.mjs cpanel-deploy/
cp tsconfig.json cpanel-deploy/
cp tailwind.config.ts cpanel-deploy/
cp postcss.config.mjs cpanel-deploy/

# Copy package.json (already optimized for cPanel)
# The package.json in cpanel-deploy is already configured

# Make start script executable
chmod +x cpanel-deploy/start.sh

# Create a zip file for easy upload
echo "📦 Creating deployment package..."
cd cpanel-deploy
zip -r ../safrplus-cpanel-deploy.zip . -x "*.git*" "node_modules/*" ".next/*"
cd ..

echo "✅ cPanel deployment package created successfully!"
echo ""
echo "📋 Next Steps:"
echo "1. Upload 'safrplus-cpanel-deploy.zip' to your cPanel File Manager"
echo "2. Extract the files in your public_html directory"
echo "3. Follow the CPANEL-DEPLOYMENT-GUIDE.md for detailed instructions"
echo ""
echo "📁 Files ready for deployment:"
echo "- safrplus-cpanel-deploy.zip (upload this to cPanel)"
echo "- CPANEL-DEPLOYMENT-GUIDE.md (follow this guide)"
echo ""
echo "🌐 Your website will be available at your domain after deployment!" 
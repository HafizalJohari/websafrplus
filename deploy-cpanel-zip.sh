#!/bin/bash

echo "🚀 Creating cPanel Deployment Package for SafrPlus Website"
echo "=========================================================="

# Clean previous builds
echo "🧹 Cleaning previous builds..."
rm -rf .next out
rm -f safrplus-cpanel-deploy-latest.zip

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the application
echo "🔨 Building application (static export)..."
npm run build

# Check if build was successful
if [ ! -d "out" ]; then
  echo "❌ Build failed! 'out' directory not found."
  exit 1
fi

# Create deployment directory
echo "📁 Creating deployment package..."
DEPLOY_DIR="cpanel-deploy-package"
rm -rf $DEPLOY_DIR
mkdir -p $DEPLOY_DIR

# Copy built files
echo "📋 Copying built files..."
cp -r out/* $DEPLOY_DIR/

# Copy .htaccess if it exists, otherwise create one
if [ -f ".htaccess" ]; then
  echo "📝 Copying .htaccess file..."
  cp .htaccess $DEPLOY_DIR/
else
  echo "📝 Creating .htaccess file..."
  cat > $DEPLOY_DIR/.htaccess << 'EOF'
# Enable Rewrite Engine
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # Handle trailing slashes
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_URI} !(.*)/$
  RewriteRule ^(.*)$ $1/ [L,R=301]
  
  # Handle Next.js routing
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^(.*)$ /index.html [L]
</IfModule>

# Security Headers
<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "SAMEORIGIN"
  Header set X-XSS-Protection "1; mode=block"
</IfModule>

# Compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>

# Cache Control
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
EOF
fi

# Create README for deployment instructions
echo "📖 Creating deployment instructions..."
cat > $DEPLOY_DIR/README-DEPLOYMENT.txt << 'EOF'
🚀 SafrPlus Website - cPanel Deployment Instructions
=====================================================

📤 Upload Instructions:
1. Upload 'safrplus-cpanel-deploy-latest.zip' to your cPanel File Manager
2. Navigate to your public_html directory (or subdirectory)
3. Extract the zip file (right-click > Extract)
4. Ensure .htaccess file is uploaded (it may be hidden - enable "Show Hidden Files")
5. Your website should be live immediately!

🌐 Access Your Website:
- If uploaded to public_html root: https://yourdomain.com
- If uploaded to subdirectory: https://yourdomain.com/subdirectory/

🔧 Configuration:
- No additional configuration needed
- The site is fully static and ready to serve
- All assets are optimized and compressed
- Includes new tubelight navigation bar

📝 Notes:
- This is a static export of Next.js
- No Node.js or server-side features required
- Works on any standard web hosting with Apache
- Includes proper .htaccess for routing

✅ Deployment Complete!
EOF

# Create zip file
echo "📦 Creating zip file..."
cd $DEPLOY_DIR
zip -r ../safrplus-cpanel-deploy-latest.zip . -q
cd ..

# Clean up deployment directory
echo "🧹 Cleaning up temporary files..."
rm -rf $DEPLOY_DIR

# Display results
echo ""
echo "✅ Deployment package created successfully!"
echo ""
echo "📦 File: safrplus-cpanel-deploy-latest.zip"
echo "📊 Size: $(du -h safrplus-cpanel-deploy-latest.zip | cut -f1)"
echo ""
echo "📤 Next Steps:"
echo "1. Upload 'safrplus-cpanel-deploy-latest.zip' to your cPanel File Manager"
echo "2. Extract the zip file in your public_html directory"
echo "3. Ensure .htaccess file is visible (enable 'Show Hidden Files')"
echo "4. Your website will be live immediately!"
echo ""
echo "🌐 Your website will be available at your domain"
echo ""
echo "✨ Features included:"
echo "- New tubelight navigation bar with SAFR+ logo"
echo "- All routes: Home, Services, About, Projects, Contact"
echo "- Theme toggle support"
echo "- Fully optimized static build"
echo ""


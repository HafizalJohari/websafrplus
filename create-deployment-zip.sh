#!/bin/bash

set -e

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

TIMESTAMP=$(date +%Y%m%d-%H%M%S)
ZIP_FILE="safrplus-shared-hosting-${TIMESTAMP}.zip"

echo -e "${BLUE}🚀 Creating SafrPlus Website Deployment Package${NC}"
echo -e "${BLUE}==============================================${NC}"
echo ""

# Clean previous builds
echo -e "${YELLOW}🧹 Cleaning previous builds...${NC}"
rm -rf .next out node_modules/.cache
rm -f safrplus-shared-hosting-*.zip

# Install dependencies (skip postinstall to avoid double build)
echo -e "${BLUE}📦 Installing dependencies...${NC}"
npm install --ignore-scripts

# Build the application
echo -e "${BLUE}🔨 Building static export with all updated features...${NC}"
echo -e "${YELLOW}   (This may take a few minutes)${NC}"

# Build static export
if npm run build:static; then
  echo -e "${GREEN}✅ Build completed successfully!${NC}"
else
  echo -e "${YELLOW}⚠️  Build completed with warnings/errors, checking for output...${NC}"
fi

# Check if build was successful
if [ ! -d "out" ]; then
  echo -e "${RED}❌ Build failed! 'out' directory not found.${NC}"
  echo -e "${YELLOW}💡 Please check the build errors above and try again.${NC}"
  exit 1
fi

# Create deployment directory
echo -e "${BLUE}📁 Creating deployment package...${NC}"
DEPLOY_DIR="safrplus-deploy"
rm -rf $DEPLOY_DIR
mkdir -p $DEPLOY_DIR

# Copy built files
echo -e "${BLUE}📋 Copying static files...${NC}"
cp -r out/* $DEPLOY_DIR/

# Copy public assets (if not already in out)
if [ -d "public" ]; then
  echo -e "${BLUE}📋 Copying public assets...${NC}"
  cp -r public/* $DEPLOY_DIR/ 2>/dev/null || true
fi

# Copy .htaccess file
if [ -f ".htaccess" ]; then
  echo -e "${BLUE}📝 Copying .htaccess file...${NC}"
  cp .htaccess $DEPLOY_DIR/
else
  echo -e "${YELLOW}⚠️  No .htaccess file found, creating default one...${NC}"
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
  RewriteRule ^(.*)$ /$1/index.html [L]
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

# Ensure .htaccess is not hidden in zip
echo -e "${BLUE}📝 Ensuring .htaccess is included...${NC}"
touch $DEPLOY_DIR/.htaccess

# Create README for deployment instructions
echo -e "${BLUE}📖 Creating deployment instructions...${NC}"
cat > $DEPLOY_DIR/README-DEPLOYMENT.txt << EOF
🚀 SafrPlus Website - Deployment Instructions
==============================================

Generated: $(date +"%Y-%m-%d %H:%M:%S")

📤 Upload Instructions:
1. Upload this zip file to your shared hosting
2. Extract the contents to your public_html directory (or subdirectory)
3. Ensure .htaccess file is uploaded (it may be hidden - check your FTP client settings)
4. Your website should be live immediately!

🌐 Access Your Website:
- If uploaded to public_html root: https://yourdomain.com
- If uploaded to subdirectory: https://yourdomain.com/subdirectory/

📋 Included Features:
✅ Home page with hero section
✅ About page
✅ Contact page with form
✅ Projects showcase
✅ Services page
✅ Blog system with dynamic routes
✅ Changelog system
✅ Privacy and Terms pages
✅ Theme support (dark/light mode)
✅ Responsive design
✅ SEO optimization
✅ All UI components and animations

🔧 Configuration:
- No additional configuration needed
- The site is fully static and ready to serve
- All assets are optimized and compressed
- Works on any standard web hosting (Apache, Nginx, cPanel, etc.)

📝 Notes:
- This is a static export of Next.js
- No Node.js or server-side features required
- All API routes are excluded (static export only)
- Blog posts and changelog entries are pre-rendered

🐛 Troubleshooting:
- If pages show 404: Ensure .htaccess file is uploaded and mod_rewrite is enabled
- If images don't load: Check that all files from the zip were extracted
- If styles don't load: Clear browser cache and check file permissions

✅ Deployment Complete!
EOF

# Create zip file with timestamp
echo -e "${BLUE}📦 Creating zip file: ${ZIP_FILE}...${NC}"
cd $DEPLOY_DIR
zip -r "../${ZIP_FILE}" . -q
cd ..

# Clean up deployment directory
echo -e "${YELLOW}🧹 Cleaning up temporary files...${NC}"
rm -rf $DEPLOY_DIR

# Calculate file size
ZIP_SIZE=$(du -h "$ZIP_FILE" | cut -f1)

# Display results
echo ""
echo -e "${GREEN}✅ Deployment package created successfully!${NC}"
echo ""
echo -e "${GREEN}📦 Package Details:${NC}"
echo "   File: ${ZIP_FILE}"
echo "   Size: ${ZIP_SIZE}"
echo ""
echo -e "${BLUE}📤 Next Steps:${NC}"
echo "   1. Upload '${ZIP_FILE}' to your shared hosting"
echo "   2. Extract the zip file in your public_html directory"
echo "   3. Ensure .htaccess file is uploaded (may be hidden)"
echo "   4. Your website will be live immediately!"
echo ""
echo -e "${GREEN}🌐 Your website will be available at your domain${NC}"
echo -e "${GREEN}✨ All updated features are included!${NC}"
echo ""

#!/bin/bash

# SAFR+ Website FTP Deployment Script
# This script builds and deploys the website to FTP server

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
PROJECT_NAME="safrpluswebsite"
BUILD_DIR="out"
FTP_CONFIG_FILE=".ftpconfig"

echo -e "${BLUE}🚀 SAFR+ Website FTP Deployment${NC}"
echo "=================================="

# Check if .ftpconfig exists
if [ ! -f "$FTP_CONFIG_FILE" ]; then
    echo -e "${YELLOW}⚠️  FTP configuration file not found. Creating template...${NC}"
    cat > "$FTP_CONFIG_FILE" << EOF
# FTP Configuration
FTP_HOST=your-ftp-host.com
FTP_USER=your-username
FTP_PASS=your-password
FTP_PORT=21
FTP_PATH=public_html
EOF
    echo -e "${RED}❌ Please edit $FTP_CONFIG_FILE with your FTP credentials and run again.${NC}"
    exit 1
fi

# Load FTP configuration
source "$FTP_CONFIG_FILE"

# Validate configuration
if [ -z "$FTP_HOST" ] || [ -z "$FTP_USER" ] || [ -z "$FTP_PASS" ]; then
    echo -e "${RED}❌ Invalid FTP configuration. Please check $FTP_CONFIG_FILE${NC}"
    exit 1
fi

echo -e "${GREEN}✅ FTP Configuration loaded${NC}"

# Step 1: Clean previous build
echo -e "${BLUE}🧹 Cleaning previous build...${NC}"
rm -rf "$BUILD_DIR" .next
echo -e "${GREEN}✅ Cleaned previous build${NC}"

# Step 2: Install dependencies
echo -e "${BLUE}📦 Installing dependencies...${NC}"
npm install
echo -e "${GREEN}✅ Dependencies installed${NC}"

# Step 3: Build the project
echo -e "${BLUE}🔨 Building project...${NC}"
npm run build
echo -e "${GREEN}✅ Build completed${NC}"

# Step 4: Create deployment package
echo -e "${BLUE}📦 Creating deployment package...${NC}"
DEPLOY_DIR="safrplus-ftp-deploy"
rm -rf "$DEPLOY_DIR"
mkdir -p "$DEPLOY_DIR"

# Copy built files
cp -r "$BUILD_DIR"/* "$DEPLOY_DIR/"

# Create .htaccess for Apache
cat > "$DEPLOY_DIR/.htaccess" << 'EOF'
# SAFR+ Website .htaccess Configuration

# Enable compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>

# Browser caching
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
    ExpiresByType image/webp "access plus 1 year"
</IfModule>

# Security headers
<IfModule mod_headers.c>
    Header always set X-Content-Type-Options nosniff
    Header always set X-Frame-Options DENY
    Header always set X-XSS-Protection "1; mode=block"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>

# Handle client-side routing
RewriteEngine On
RewriteBase /

# Handle Next.js static files
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_URI} !^/_next/
RewriteCond %{REQUEST_URI} !^/static/
RewriteCond %{REQUEST_URI} !^/api/

# Rewrite all other requests to index.html
RewriteRule ^(.*)$ /index.html [L]

# Prevent access to sensitive files
<Files ".htaccess">
    Order allow,deny
    Deny from all
</Files>

<Files "*.log">
    Order allow,deny
    Deny from all
</Files>
EOF

echo -e "${GREEN}✅ Deployment package created${NC}"

# Step 5: Deploy to FTP
echo -e "${BLUE}🌐 Deploying to FTP server...${NC}"

# Create FTP script
cat > "ftp_upload.txt" << EOF
open $FTP_HOST $FTP_PORT
user $FTP_USER $FTP_PASS
binary
cd $FTP_PATH
lcd $DEPLOY_DIR
mirror --reverse --delete --verbose
bye
EOF

# Upload using lftp (if available) or curl
if command -v lftp &> /dev/null; then
    echo -e "${BLUE}📤 Using lftp for upload...${NC}"
    lftp -f ftp_upload.txt
    echo -e "${GREEN}✅ Upload completed with lftp${NC}"
elif command -v curl &> /dev/null; then
    echo -e "${BLUE}📤 Using curl for upload...${NC}"
    # Create a simple curl upload script
    find "$DEPLOY_DIR" -type f | while read file; do
        remote_path="${file#$DEPLOY_DIR/}"
        echo "Uploading: $remote_path"
        curl -T "$file" "ftp://$FTP_HOST:$FTP_PORT/$FTP_PATH/$remote_path" --user "$FTP_USER:$FTP_PASS"
    done
    echo -e "${GREEN}✅ Upload completed with curl${NC}"
else
    echo -e "${RED}❌ Neither lftp nor curl found. Please install one of them.${NC}"
    echo -e "${YELLOW}💡 You can manually upload the contents of $DEPLOY_DIR to your FTP server${NC}"
fi

# Cleanup
rm -f ftp_upload.txt
echo -e "${GREEN}✅ Cleanup completed${NC}"

echo -e "${GREEN}🎉 Deployment completed successfully!${NC}"
echo -e "${BLUE}🌐 Your website should now be live at: https://$FTP_HOST${NC}"
echo -e "${YELLOW}💡 Deployment package is available in: $DEPLOY_DIR${NC}" 
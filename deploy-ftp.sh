#!/bin/bash

# Quick FTP Deployment Script for SAFR+ Website
# Simplified version for easy deployment

set -e

echo "🚀 SAFR+ Website FTP Deployment"
echo "================================"

# Check for FTP config
if [ ! -f ".ftpconfig" ]; then
    echo "❌ .ftpconfig file not found!"
    echo "Please create .ftpconfig with your FTP credentials:"
    echo "FTP_HOST=your-host.com"
    echo "FTP_USER=your-username"
    echo "FTP_PASS=your-password"
    echo "FTP_PORT=21"
    echo "FTP_PATH=public_html"
    exit 1
fi

# Load config
source .ftpconfig

echo "📦 Building project..."
npm install
npm run build

echo "📁 Creating deployment package..."
DEPLOY_DIR="safrplus-deploy"
rm -rf "$DEPLOY_DIR"
mkdir -p "$DEPLOY_DIR"
cp -r out/* "$DEPLOY_DIR/"

# Create .htaccess
cat > "$DEPLOY_DIR/.htaccess" << 'EOF'
RewriteEngine On
RewriteBase /
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /index.html [L]
EOF

echo "🌐 Uploading to FTP server..."
if command -v lftp &> /dev/null; then
    lftp -c "open $FTP_HOST:$FTP_PORT; user $FTP_USER $FTP_PASS; cd $FTP_PATH; mirror --reverse --delete $DEPLOY_DIR ."
elif command -v curl &> /dev/null; then
    find "$DEPLOY_DIR" -type f | while read file; do
        remote_path="${file#$DEPLOY_DIR/}"
        echo "Uploading: $remote_path"
        curl -T "$file" "ftp://$FTP_HOST:$FTP_PORT/$FTP_PATH/$remote_path" --user "$FTP_USER:$FTP_PASS" --ftp-create-dirs
    done
else
    echo "❌ Neither lftp nor curl found. Please install one of them."
    echo "💡 Manual upload: Upload contents of $DEPLOY_DIR to your FTP server"
fi

echo "✅ Deployment completed!"
echo "🌐 Your website should be live at: https://$FTP_HOST" 
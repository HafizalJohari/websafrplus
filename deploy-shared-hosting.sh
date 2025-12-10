#!/bin/bash

set -e

echo "🚀 SAFR+ Website - Shared Hosting Deployment Package Builder"
echo "============================================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
DEPLOY_DIR="safrplus-shared-hosting-deploy"
ZIP_FILE="safrplus-shared-hosting-$(date +%Y%m%d-%H%M%S).zip"
TIMESTAMP=$(date +"%Y-%m-%d %H:%M:%S")

# Clean up previous deployment
if [ -d "$DEPLOY_DIR" ]; then
  echo -e "${YELLOW}🧹 Cleaning up previous deployment...${NC}"
  rm -rf "$DEPLOY_DIR"
fi

# Create deployment directory
echo -e "${BLUE}📦 Creating deployment directory...${NC}"
mkdir -p "$DEPLOY_DIR"

# Step 1: Copy application source files (NO build artifacts, NO API routes)
echo -e "${BLUE}📋 Copying source files (excluding build artifacts and API routes)...${NC}"
# Copy app directory but exclude API routes (not needed for static export)
mkdir -p "$DEPLOY_DIR/app"
cp -r app/* "$DEPLOY_DIR/app/" 2>/dev/null || true
# Remove API directory if it exists (not needed for static export)
rm -rf "$DEPLOY_DIR/app/api" 2>/dev/null || true
cp -r components "$DEPLOY_DIR/"
cp -r lib "$DEPLOY_DIR/"
cp -r hooks "$DEPLOY_DIR/" 2>/dev/null || true
cp -r public "$DEPLOY_DIR/"
cp -r styles "$DEPLOY_DIR/" 2>/dev/null || true

# Step 2: Copy configuration files
echo -e "${BLUE}⚙️  Copying configuration files...${NC}"
cp next.config.mjs "$DEPLOY_DIR/"
cp tsconfig.json "$DEPLOY_DIR/"
cp tailwind.config.ts "$DEPLOY_DIR/"
cp postcss.config.mjs "$DEPLOY_DIR/" 2>/dev/null || true
cp components.json "$DEPLOY_DIR/" 2>/dev/null || true

# Step 3: Create production package.json
echo -e "${BLUE}📝 Creating production package.json...${NC}"
cat > "$DEPLOY_DIR/package.json" << 'EOF'
{
  "name": "safrplus-website",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "start": "next start",
    "build": "next build",
    "dev": "next dev"
  },
  "dependencies": {
    "@hookform/resolvers": "^3.9.1",
    "@radix-ui/react-accordion": "latest",
    "@radix-ui/react-alert-dialog": "latest",
    "@radix-ui/react-aspect-ratio": "latest",
    "@radix-ui/react-avatar": "latest",
    "@radix-ui/react-checkbox": "latest",
    "@radix-ui/react-collapsible": "latest",
    "@radix-ui/react-context-menu": "latest",
    "@radix-ui/react-dialog": "latest",
    "@radix-ui/react-dropdown-menu": "latest",
    "@radix-ui/react-hover-card": "latest",
    "@radix-ui/react-label": "latest",
    "@radix-ui/react-menubar": "latest",
    "@radix-ui/react-navigation-menu": "latest",
    "@radix-ui/react-popover": "latest",
    "@radix-ui/react-progress": "latest",
    "@radix-ui/react-radio-group": "latest",
    "@radix-ui/react-scroll-area": "latest",
    "@radix-ui/react-select": "latest",
    "@radix-ui/react-separator": "latest",
    "@radix-ui/react-slider": "latest",
    "@radix-ui/react-slot": "latest",
    "@radix-ui/react-switch": "latest",
    "@radix-ui/react-tabs": "latest",
    "@radix-ui/react-toast": "latest",
    "@radix-ui/react-toggle": "latest",
    "@radix-ui/react-toggle-group": "latest",
    "@radix-ui/react-tooltip": "latest",
    "autoprefixer": "^10.4.20",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "cmdk": "latest",
    "date-fns": "4.1.0",
    "embla-carousel-react": "latest",
    "framer-motion": "^12.23.6",
    "input-otp": "latest",
    "lucide-react": "^0.454.0",
    "next": "15.2.4",
    "next-themes": "latest",
    "react": "^19",
    "react-day-picker": "latest",
    "react-dom": "^19",
    "react-hook-form": "latest",
    "react-resizable-panels": "latest",
    "recharts": "latest",
    "sonner": "latest",
    "tailwind-merge": "^2.5.5",
    "tailwindcss-animate": "^1.0.7",
    "three": "latest",
    "vaul": "latest",
    "zod": "^3.24.1"
  },
  "devDependencies": {
    "@types/node": "^22",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@types/three": "^0.178.1",
    "postcss": "^8.5",
    "tailwindcss": "^3.4.17",
    "typescript": "^5"
  },
  "engines": {
    "node": ">=18.0.0",
    "npm": ">=9.0.0"
  }
}
EOF

# Step 4: Create next.config.mjs for shared hosting (static export)
echo -e "${BLUE}⚙️  Creating shared hosting next.config.mjs...${NC}"
cat > "$DEPLOY_DIR/next.config.mjs" << 'EOF'
/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Production optimizations
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  // Static export for shared hosting (no Node.js required)
  output: 'export',
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  // Handle environment variables
  env: {
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL || 'https://safrplus.dev',
  },
}

export default nextConfig
EOF

# Step 5: Create build script for static export
echo -e "${BLUE}📝 Creating build script...${NC}"
cat > "$DEPLOY_DIR/build.sh" << 'EOF'
#!/bin/bash
echo "Building SAFR+ Website for static export..."
npm install
npm run build
echo "✅ Build complete! Upload the 'out' folder contents to your web root."
EOF
chmod +x "$DEPLOY_DIR/build.sh"

# Step 6: Create .htaccess for Apache (static export routing)
echo -e "${BLUE}📝 Creating .htaccess file...${NC}"
cat > "$DEPLOY_DIR/.htaccess" << 'EOF'
# Enable Rewrite Engine
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # Handle trailing slashes
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_URI} !(.*)/$
  RewriteRule ^(.*)$ $1/ [L,R=301]
  
  # Handle Next.js static export routing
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

# Step 7: Create web.config for IIS (if needed)
echo -e "${BLUE}📝 Creating web.config for IIS...${NC}"
cat > "$DEPLOY_DIR/web.config" << 'EOF'
<?xml version="1.0" encoding="UTF-8"?>
<configuration>
  <system.webServer>
    <rewrite>
      <rules>
        <rule name="Next.js Routes" stopProcessing="true">
          <match url=".*" />
          <conditions logicalGrouping="MatchAll">
            <add input="{REQUEST_FILENAME}" matchType="IsFile" negate="true" />
            <add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" />
          </conditions>
          <action type="Rewrite" url="/" />
        </rule>
      </rules>
    </rewrite>
  </system.webServer>
</configuration>
EOF

# Step 8: Create README for deployment
echo -e "${BLUE}📝 Creating deployment README...${NC}"
cat > "$DEPLOY_DIR/README-DEPLOYMENT.md" << EOF
# SAFR+ Website - Shared Hosting Deployment Guide

**Generated:** $TIMESTAMP

## 📋 Hosting Configuration

### Static Website Hosting (No Node.js Required)

This is a **static website** that can be hosted on any web server (Apache, Nginx, cPanel, etc.).

| Setting | Value |
|---------|-------|
| **Hosting Type** | Static HTML/CSS/JS |
| **Web Server** | Apache, Nginx, or any static file server |
| **Upload Location** | \`public_html\` or \`www\` directory |

## 📤 Deployment Steps

### Option 1: Build Locally and Upload Static Files (Recommended)

1. **Extract the package** on your local machine
2. **Install dependencies**:
   \`\`\`bash
   cd $DEPLOY_DIR
   npm install
   \`\`\`

3. **Build the static export**:
   \`\`\`bash
   npm run build
   \`\`\`

   This creates an \`out\` folder with all static files.

4. **Upload the \`out\` folder contents** to your web server's root directory (\`public_html\` or \`www\`)

5. **Upload the \`.htaccess\` file** to the same directory

### Option 2: Build on Server (if you have SSH access)

1. **Upload the entire \`$DEPLOY_DIR\` folder** to your hosting
2. **SSH into your server** and run:
   \`\`\`bash
   cd /path/to/$DEPLOY_DIR
   npm install
   npm run build
   \`\`\`

3. **Copy the \`out\` folder contents** to your web root:
   \`\`\`bash
   cp -r out/* /path/to/public_html/
   cp .htaccess /path/to/public_html/
   \`\`\`

## 📁 Included Features

- ✅ All app pages (home, about, contact, projects, services)
- ✅ Blog system with dynamic routes
- ✅ Changelog system
- ✅ Privacy and Terms pages
- ✅ All components and UI elements
- ✅ Theme support (dark/light mode)
- ✅ Responsive design
- ✅ SEO optimization

## 🌐 Environment Variables

If building on the server, you can set these environment variables:
- \`NEXT_PUBLIC_APP_URL\`: Your website URL (default: https://safrplus.dev)

For local builds, edit \`next.config.mjs\` before building.

## 🐛 Troubleshooting

### Pages not loading / 404 errors
- Ensure \`.htaccess\` file is uploaded to your web root
- Verify all files from \`out\` folder were uploaded
- Check file permissions (directories: 755, files: 644)
- Ensure your hosting supports URL rewriting (mod_rewrite for Apache)

### Build errors
- Run \`npm install\` first
- Check Node.js version (18+ required for building)
- Review build logs for specific errors
- Ensure all source files are present

### Images not loading
- Verify \`public\` folder contents were included in build
- Check image paths in the code
- Ensure images are in the \`out\` folder after build

## 📞 Support

For issues or questions, check the main project documentation.

---
**Package Version:** 1.0.0
**Build Date:** $TIMESTAMP
EOF

# Step 9: Create .gitignore for deployment
echo -e "${BLUE}📝 Creating .gitignore...${NC}"
cat > "$DEPLOY_DIR/.gitignore" << 'EOF'
# Dependencies (will be installed on server)
node_modules/
.pnp
.pnp.js

# Testing
coverage/

# Next.js (will be built on server)
.next/
out/
build/
dist/

# Production logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# IDE
.idea/
.vscode/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db
EOF

# Step 10: Create deployment info file
echo -e "${BLUE}📝 Creating deployment info...${NC}"
cat > "$DEPLOY_DIR/DEPLOYMENT-INFO.txt" << EOF
SAFR+ Website - Shared Hosting Deployment Package
==================================================

Generated: $TIMESTAMP
Package: $DEPLOY_DIR
Zip File: $ZIP_FILE

Contents:
- Complete Next.js application source code
- All source files (app, components, lib, hooks, public, styles)
- Configuration files (next.config.mjs, tsconfig.json, etc.)
- Production package.json
- Build script (build.sh)
- Deployment scripts and documentation

Note: This package uses static export (output: 'export')
- Build locally or on server to create the 'out' folder
- Upload 'out' folder contents to your web root
- No Node.js server required - works on any static hosting!

Next Steps:
1. Extract this package to your hosting directory
2. Run: npm install --production
3. Run: npm run build
4. Run: npm start
5. Configure your hosting to use Node.js

For detailed instructions, see README-DEPLOYMENT.md
EOF

# Step 11: Create the zip file (excluding unnecessary files)
echo -e "${BLUE}📦 Creating optimized zip file...${NC}"
cd "$DEPLOY_DIR"
# Exclude .next, node_modules, .git, and other build artifacts
zip -r "../$ZIP_FILE" . \
  -x "*.git*" \
  -x "*node_modules*" \
  -x "*.next*" \
  -x "*out*" \
  -x "*.DS_Store" \
  -x "*Thumbs.db" \
  -x "*.log" \
  -q
cd ..

# Step 12: Calculate file size
ZIP_SIZE=$(du -h "$ZIP_FILE" | cut -f1)

# Summary
echo ""
echo -e "${GREEN}✅ Deployment package created successfully!${NC}"
echo ""
echo -e "${GREEN}📦 Package Details:${NC}"
echo "   Directory: $DEPLOY_DIR"
echo "   Zip File: $ZIP_FILE"
echo "   Size: $ZIP_SIZE"
echo ""
echo -e "${BLUE}📋 Next Steps:${NC}"
echo ""
echo -e "${YELLOW}Option 1: Build Locally (Recommended)${NC}"
echo "   1. Extract '$ZIP_FILE' on your local machine"
echo "   2. Run: cd $DEPLOY_DIR && npm install && npm run build"
echo "   3. Upload the 'out' folder contents to your web root (public_html)"
echo "   4. Upload the '.htaccess' file to your web root"
echo ""
echo -e "${YELLOW}Option 2: Build on Server${NC}"
echo "   1. Upload '$ZIP_FILE' to your shared hosting"
echo "   2. Extract the zip file"
echo "   3. SSH into your server and run:"
echo "      cd $DEPLOY_DIR"
echo "      npm install"
echo "      npm run build"
echo "   4. Copy 'out' folder contents to your web root"
echo ""
echo -e "${GREEN}✅ This is a static website - no Node.js server needed!${NC}"
echo ""
echo -e "${YELLOW}📖 For detailed instructions, see: $DEPLOY_DIR/README-DEPLOYMENT.md${NC}"
echo ""
echo -e "${GREEN}🎉 Ready for deployment!${NC}"


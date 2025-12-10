#!/bin/bash

# Hybrid Deployment Script for cPanel
# Choose between static export (lowest resources) or Node.js (more features)

echo "🚀 SafrPlus Website Deployment"
echo "================================"
echo "1. Static Export (5-10MB, fastest, no server-side features)"
echo "2. Node.js Server (50-100MB, full features, requires Node.js)"
echo "3. Hybrid (static + minimal Node.js for API)"
echo ""

read -p "Choose deployment type (1/2/3): " choice

case $choice in
  1)
    echo "📦 Deploying Static Export..."
    # Static export deployment
    rm -rf .next out
    npm install
    npm run build:static
    
    mkdir -p static-deploy
    cp -r out/* static-deploy/
    zip -r safrplus-static.zip static-deploy/
    
    echo "✅ Static export ready! Upload 'safrplus-static.zip' to public_html"
    echo "💡 Resource usage: ~5-10MB"
    ;;
    
  2)
    echo "🖥️ Deploying Node.js Server..."
    # Node.js deployment
    rm -rf .next
    npm install
    npm run build
    
    # Create deployment package
    mkdir -p nodejs-deploy
    cp -r .next nodejs-deploy/
    cp -r public nodejs-deploy/
    cp package.json nodejs-deploy/
    cp server.js nodejs-deploy/
    cp ecosystem.config.js nodejs-deploy/
    cp next.config.mjs nodejs-deploy/
    
    # Create start script
    cat > nodejs-deploy/start.sh << 'EOF'
#!/bin/bash
export NODE_ENV=production
export PORT=3000
npm install --production
npx pm2 start ecosystem.config.js
EOF
    chmod +x nodejs-deploy/start.sh
    
    zip -r safrplus-nodejs.zip nodejs-deploy/
    
    echo "✅ Node.js deployment ready! Upload 'safrplus-nodejs.zip'"
    echo "💡 Resource usage: ~50-100MB"
    ;;
    
  3)
    echo "🔄 Deploying Hybrid Solution..."
    # Hybrid approach
    rm -rf .next out
    npm install
    npm run build:static
    
    # Create hybrid package
    mkdir -p hybrid-deploy
    cp -r out/* hybrid-deploy/
    
    # Add minimal Node.js for API routes only
    mkdir -p hybrid-deploy/api
    cp server.js hybrid-deploy/api/
    cp package.json hybrid-deploy/api/
    
    # Create .htaccess for API routing
    cat > hybrid-deploy/.htaccess << 'EOF'
RewriteEngine On

# Serve static files directly
RewriteCond %{REQUEST_FILENAME} -f
RewriteRule ^ - [L]

# Route API calls to Node.js
RewriteRule ^api/(.*)$ http://localhost:3000/api/$1 [P,L]

# Serve static pages
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /$1/index.html [L]
EOF
    
    zip -r safrplus-hybrid.zip hybrid-deploy/
    
    echo "✅ Hybrid deployment ready! Upload 'safrplus-hybrid.zip'"
    echo "💡 Resource usage: ~10-30MB"
    ;;
    
  *)
    echo "❌ Invalid choice. Please run the script again."
    exit 1
    ;;
esac

echo ""
echo "📋 Deployment Instructions:"
echo "1. Upload the generated zip file to your cPanel"
echo "2. Extract in public_html directory"
echo "3. For Node.js/Hybrid: Run 'npm install && npm start' in terminal"
echo "4. For Static: No additional steps needed"
echo ""
echo "🔧 cPanel Setup:"
echo "- Enable Node.js in cPanel if using options 2 or 3"
echo "- Set Node.js version to 18+"
echo "- Configure domain to point to the extracted folder" 
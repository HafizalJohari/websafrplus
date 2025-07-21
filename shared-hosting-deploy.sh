#!/bin/bash

echo "🚀 Preparing SafrPlus Website for Shared Hosting Deployment"
echo "=========================================================="

# Create deployment directory
mkdir -p shared-hosting-deploy
cd shared-hosting-deploy

# Copy necessary files
echo "📦 Copying application files..."
cp -r ../app ../components ../lib ../public ../styles ../.next ./
cp ../package.json ../package-lock.json ../next.config.mjs ./

# Create a simple start script for shared hosting
echo "📝 Creating startup script..."
cat > start.sh << 'EOF'
#!/bin/bash
echo "Starting SafrPlus Website..."
npm start
EOF

chmod +x start.sh

# Create a simple package.json for production
echo "📋 Creating production package.json..."
cat > package.json << 'EOF'
{
  "name": "safrplus-website",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "start": "node .next/standalone/server.js",
    "build": "next build"
  },
  "dependencies": {
    "next": "15.2.4",
    "react": "^19",
    "react-dom": "^19"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
EOF

echo "✅ Deployment package created in 'shared-hosting-deploy' folder"
echo ""
echo "📤 Next steps:"
echo "1. Upload the entire 'shared-hosting-deploy' folder to your hosting"
echo "2. Set Application Root to the folder path on your server"
echo "3. Set Application Startup File to: npm start"
echo "4. Set Application Mode to: Production"
echo ""
echo "🌐 Your app will be available at: https://safrplus.dev" 
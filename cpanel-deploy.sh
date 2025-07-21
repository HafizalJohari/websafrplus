#!/bin/bash

echo "🚀 Preparing SafrPlus Website for cPanel Deployment"
echo "=================================================="

# Create cPanel deployment directory
mkdir -p cpanel-deploy
cd cpanel-deploy

# Copy necessary files for cPanel
echo "📦 Copying application files..."
cp -r ../app ../components ../lib ../public ../styles ./
cp ../package.json ../package-lock.json ../next.config.mjs ./

# Create cPanel-specific package.json
echo "📋 Creating cPanel package.json..."
cat > package.json << 'EOF'
{
  "name": "safrplus-website",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start -p $PORT",
    "lint": "next lint"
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

# Create .htaccess for cPanel
echo "📝 Creating .htaccess file..."
cat > .htaccess << 'EOF'
RewriteEngine On

# Handle Next.js routing
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /index.html [QSA,L]

# Security headers
Header always set X-Content-Type-Options nosniff
Header always set X-Frame-Options DENY
Header always set X-XSS-Protection "1; mode=block"
EOF

# Create cPanel startup script
echo "📝 Creating cPanel startup script..."
cat > start.sh << 'EOF'
#!/bin/bash
echo "Starting SafrPlus Website on cPanel..."
export PORT=$PORT
npm start
EOF

chmod +x start.sh

# Create a simple index.html for cPanel
echo "📝 Creating index.html..."
cat > index.html << 'EOF'
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SafrPlus - Loading...</title>
    <style>
        body { 
            margin: 0; 
            font-family: Arial, sans-serif; 
            display: flex; 
            justify-content: center; 
            align-items: center; 
            height: 100vh; 
            background: #f5f5f5; 
        }
        .loader { 
            text-align: center; 
        }
        .spinner { 
            border: 4px solid #f3f3f3; 
            border-top: 4px solid #3498db; 
            border-radius: 50%; 
            width: 40px; 
            height: 40px; 
            animation: spin 1s linear infinite; 
            margin: 0 auto 20px; 
        }
        @keyframes spin { 
            0% { transform: rotate(0deg); } 
            100% { transform: rotate(360deg); } 
        }
    </style>
</head>
<body>
    <div class="loader">
        <div class="spinner"></div>
        <h2>Loading SafrPlus...</h2>
        <p>Please wait while the application loads.</p>
    </div>
    <script>
        // Redirect to the Node.js app when it's ready
        setTimeout(() => {
            window.location.href = '/app';
        }, 2000);
    </script>
</body>
</html>
EOF

echo "✅ cPanel deployment package created in 'cpanel-deploy' folder"
echo ""
echo "📤 cPanel Deployment Steps:"
echo "1. Upload the 'cpanel-deploy' folder to your cPanel public_html"
echo "2. In cPanel, go to 'Setup Node.js App'"
echo "3. Create a new Node.js application"
echo "4. Set the following:"
echo "   - Node.js version: 22.16.0"
echo "   - Application mode: Production"
echo "   - Application root: /home/username/public_html/cpanel-deploy"
echo "   - Application startup file: npm start"
echo "   - Application URL: safrplus.dev"
echo ""
echo "🌐 Your app will be available at: https://safrplus.dev" 
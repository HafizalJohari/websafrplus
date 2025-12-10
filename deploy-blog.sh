#!/bin/bash

echo "🚀 Creating SAFR+ Blog Deployment Package..."

# Create deployment directory
DEPLOY_DIR="safrplus-blog-deploy"
rm -rf $DEPLOY_DIR
mkdir -p $DEPLOY_DIR

# Copy static export
echo "📁 Copying static export..."
cp -r out/* $DEPLOY_DIR/

# Copy .htaccess for proper routing
echo "🔧 Adding Apache configuration..."
cp .htaccess $DEPLOY_DIR/

# Create deployment info
echo "📝 Creating deployment info..."
cat > $DEPLOY_DIR/DEPLOYMENT-INFO.md << 'EOF'
# SAFR+ Blog Deployment Package

## 📦 What's Included
- Complete Next.js static export
- Blog listing page (/blog)
- Individual blog posts (9+ articles)
- All pages: Home, About, Services, Projects, Contact, etc.
- Responsive design with TailwindCSS
- Dark/Light theme support

## 🚀 Deployment Instructions
1. Upload this entire folder to your cPanel public_html directory
2. Extract all files
3. Your website will be live immediately!

## 📊 Blog Features
- Featured articles section
- Search functionality
- Category filtering
- Newsletter subscription
- Responsive blog cards
- SEO optimized

## 🔗 Blog Posts Included
- The Future of AI in Software Development
- Building Scalable Web Applications with Next.js 14
- DevOps Best Practices for Modern Teams
- Optimizing Database Performance in Production
- Security Best Practices for Web Applications
- Microservices Architecture: When and How to Use It
- React Performance Optimization Techniques
- API Design Principles for Modern Applications
- Cloud Migration Strategies for Legacy Applications

## 📁 File Structure
```
/
├── index.html (Homepage)
├── blog/
│   ├── index.html (Blog listing)
│   ├── future-of-ai-in-software-development/
│   ├── building-scalable-web-applications-nextjs-14/
│   └── [other blog posts...]
├── about/
├── services/
├── projects/
├── contact/
├── _next/ (Assets)
└── .htaccess (Apache config)
```

## ✅ Ready to Deploy!
This package contains everything needed for your SAFR+ website with full blog functionality.
EOF

# Create zip file
echo "📦 Creating deployment package..."
zip -r safrplus-blog-deploy.zip $DEPLOY_DIR

# Clean up
rm -rf $DEPLOY_DIR

echo "✅ Deployment package created: safrplus-blog-deploy.zip"
echo "📊 Package size: $(du -h safrplus-blog-deploy.zip | cut -f1)"
echo ""
echo "🎯 Next Steps:"
echo "1. Upload safrplus-blog-deploy.zip to cPanel"
echo "2. Extract in your public_html directory"
echo "3. Your blog will be live at yourdomain.com/blog"
echo ""
echo "🚀 Your SAFR+ website with complete blog is ready to deploy!" 
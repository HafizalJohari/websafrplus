# 🚀 Low-Resource cPanel Deployment Guide

## 📊 Resource Comparison

| Deployment Type | Memory Usage | CPU Usage | Setup Complexity | Features |
|----------------|--------------|-----------|------------------|----------|
| **Static Export** | 5-10MB | Minimal | ⭐ | Static pages only |
| **Node.js Server** | 50-100MB | Medium | ⭐⭐⭐ | Full Next.js features |
| **Hybrid** | 10-30MB | Low | ⭐⭐ | Static + API routes |

## 🎯 **Recommended: Static Export (Lowest Resources)**

### Step 1: Build Static Export
```bash
# Run the deployment script
chmod +x deploy-static.sh
./deploy-static.sh
```

### Step 2: Upload to cPanel
1. Go to cPanel → File Manager
2. Navigate to `public_html`
3. Upload `safrplus-static-deploy.zip`
4. Extract the zip file
5. Your site is now live! 🎉

### Step 3: Configure Domain (Optional)
- Point your domain to the extracted folder
- No additional configuration needed

## 🖥️ **Alternative: Optimized Node.js Server**

### Prerequisites
- cPanel with Node.js support
- Node.js 18+ enabled
- PM2 process manager (usually included)

### Step 1: Prepare Deployment
```bash
# Run the hybrid deployment script
chmod +x deploy-hybrid.sh
./deploy-hybrid.sh
# Choose option 2 for Node.js
```

### Step 2: Upload and Setup
1. Upload `safrplus-nodejs.zip` to cPanel
2. Extract in `public_html`
3. Open Terminal in cPanel
4. Navigate to extracted folder
5. Run: `npm install && npm start`

### Step 3: Configure PM2 (Optional)
```bash
# Install PM2 globally
npm install -g pm2

# Start with PM2 for better process management
pm2 start ecosystem.config.js

# Save PM2 configuration
pm2 save
pm2 startup
```

## 🔧 **Performance Optimizations**

### 1. Memory Optimization
```javascript
// In next.config.mjs
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  // Reduce memory usage
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['@radix-ui/react-icons']
  }
}
```

### 2. Image Optimization
```javascript
// Use next/image with unoptimized for static export
images: {
  unoptimized: true,
  formats: ['image/webp'],
  minimumCacheTTL: 60,
}
```

### 3. Bundle Optimization
```javascript
// In next.config.mjs
const nextConfig = {
  // Reduce bundle size
  experimental: {
    optimizePackageImports: [
      '@radix-ui/react-icons',
      'lucide-react',
      'framer-motion'
    ]
  }
}
```

## 📁 **File Structure After Deployment**

### Static Export
```
public_html/
├── index.html
├── about/
│   └── index.html
├── services/
│   └── index.html
├── _next/
│   └── static/
└── .htaccess
```

### Node.js Server
```
public_html/
├── .next/
├── public/
├── server.js
├── package.json
├── ecosystem.config.js
└── start.sh
```

## 🚨 **Troubleshooting**

### Common Issues

1. **"Module not found" errors**
   ```bash
   # Reinstall dependencies
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **Port already in use**
   ```bash
   # Check running processes
   pm2 list
   pm2 delete all
   pm2 start ecosystem.config.js
   ```

3. **Memory exceeded**
   ```bash
   # Restart with lower memory limit
   pm2 restart safrplus-website
   ```

4. **Static files not loading**
   - Check `.htaccess` file exists
   - Verify file permissions (644 for files, 755 for folders)
   - Clear browser cache

### Performance Monitoring
```bash
# Check memory usage
pm2 monit

# View logs
pm2 logs safrplus-website

# Restart if needed
pm2 restart safrplus-website
```

## 💡 **Pro Tips for Low Resources**

1. **Use Static Export** when possible - it's the most resource-efficient
2. **Enable gzip compression** in cPanel
3. **Use CDN** for static assets (Cloudflare, etc.)
4. **Optimize images** before uploading
5. **Minimize dependencies** - remove unused packages
6. **Use PM2** for process management and auto-restart
7. **Monitor memory usage** regularly

## 🔄 **Auto-Deployment Setup**

### GitHub Actions (Optional)
```yaml
# .github/workflows/deploy.yml
name: Deploy to cPanel
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build:static
      - uses: easingthemes/ssh-deploy@main
        env:
          SSH_PRIVATE_KEY: ${{ secrets.SSH_PRIVATE_KEY }}
          REMOTE_HOST: ${{ secrets.REMOTE_HOST }}
          REMOTE_USER: ${{ secrets.REMOTE_USER }}
          SOURCE: "out/"
          TARGET: "/public_html/"
```

## 📞 **Support**

If you encounter issues:
1. Check cPanel error logs
2. Verify Node.js version (18+)
3. Ensure sufficient disk space
4. Contact your hosting provider for Node.js support

---

**🎉 Your SafrPlus website is now optimized for low-resource cPanel deployment!** 
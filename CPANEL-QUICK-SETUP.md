# 🚀 cPanel Quick Setup Guide

## 📦 Files Ready for Deployment

✅ **Deployment Package**: `safrplus-cpanel-deploy.zip`
✅ **Detailed Guide**: `CPANEL-DEPLOYMENT-GUIDE.md`
✅ **Quick Reference**: This file

## ⚡ Quick Deployment Steps

### 1. Upload to cPanel
- **File Manager** → Upload `safrplus-cpanel-deploy.zip`
- **Extract** in `public_html` directory

### 2. Setup Node.js App
- **cPanel** → **Node.js App Manager**
- **Create Application** with these settings:

| Setting | Value |
|---------|-------|
| Node.js version | 20.x (latest available) |
| Application mode | Production |
| Application root | `
` |
| Application URL | `yourdomain.com` |
| Application startup file | `start.sh` |
| Passenger port | Default (3000) |

### 3. Environment Variables
```
NODE_ENV=production
PORT=3000
```

### 4. Deploy & Test
- **Click "Create"** to deploy
- **Wait for completion** (2-3 minutes)
- **Visit your domain** to test

## 🔧 Common Issues & Solutions

### ❌ Application Won't Start
- Check **error logs** in cPanel
- Verify **Node.js version** (18+ required)
- Ensure **start.sh** is executable (755)

### ❌ Static Files Not Loading
- Verify **.htaccess** is in root directory
- Check **file permissions** (644 for files, 755 for dirs)

### ❌ Routing Issues
- Confirm **.htaccess** configuration
- Check **Next.js config** (next.config.mjs)

## 📞 Support

- **Hosting Provider**: Contact for Node.js package installation
- **cPanel Docs**: https://docs.cpanel.net/
- **Detailed Guide**: See `CPANEL-DEPLOYMENT-GUIDE.md`

## 🎯 Success Checklist

- [ ] Files uploaded to cPanel
- [ ] Node.js app created in cPanel
- [ ] Application shows "Running" status
- [ ] Website loads at your domain
- [ ] All pages and navigation work
- [ ] Contact forms function properly
- [ ] Mobile responsiveness works

---

**🌐 Your SafrPlus website will be live at your domain after successful deployment!** 
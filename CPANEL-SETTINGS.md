# 🎯 cPanel Settings Quick Reference

## 📋 Exact Settings for Your Interface

Copy these settings exactly into your cPanel "Setup Node.js App":

| **Field** | **Value** |
|-----------|-----------|
| **Node.js version** | `22.16.0 (recommended)` |
| **Application mode** | `Production` |
| **Application root** | `/home/username/public_html/cpanel-deploy` |
| **Application URL** | `safrplus.dev` |
| **Application startup file** | `npm start` |

## ⚠️ Important Notes

1. **Replace `username`** with your actual cPanel username
2. **Make sure** the `cpanel-deploy` folder is uploaded to `public_html`
3. **Set Application mode** to `Production` (not Development)
4. **Use `npm start`** as the startup file

## 🚀 Quick Steps

1. ✅ Upload `cpanel-deploy` folder to cPanel
2. ✅ Go to "Setup Node.js App" in cPanel
3. ✅ Create new application with settings above
4. ✅ Install dependencies: `npm install --production`
5. ✅ Build app: `npm run build`
6. ✅ Start the application
7. 🌐 Visit: https://safrplus.dev

## 📞 If You Get Stuck

- Check `CPANEL-DEPLOYMENT-GUIDE.md` for detailed instructions
- Verify all file paths are correct
- Contact your hosting provider's support 
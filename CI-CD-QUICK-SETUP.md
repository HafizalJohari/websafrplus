# 🚀 Quick CI/CD Setup for cPanel

## ✅ Setup Checklist

### 1. GitHub Repository Setup
- [ ] Push your code to GitHub
- [ ] Go to repository Settings → Secrets and variables → Actions
- [ ] Add these secrets:

| Secret Name | Value |
|-------------|-------|
| `CPANEL_FTP_SERVER` | `safrplus.dev` |
| `CPANEL_FTP_USERNAME` | `safrplus` |
| `CPANEL_FTP_PASSWORD` | `your-ftp-password` |
| `CPANEL_FTP_PATH` | `/home/safrplus/public_html/cpanel-deploy` |

### 2. cPanel Initial Setup (One-time)
- [ ] Upload `cpanel-deploy` folder to cPanel
- [ ] Go to "Setup Node.js App"
- [ ] Create application with settings:
  - Node.js version: `22.16.0`
  - Application mode: `Production`
  - Application root: `/home/safrplus/public_html/cpanel-deploy`
  - Application URL: `safrplus.dev`
  - Application startup file: `npm start`

### 3. Test Deployment
- [ ] Make a small change to your code
- [ ] Push to main branch
- [ ] Check GitHub Actions tab
- [ ] Verify deployment at https://safrplus.dev

## 🔄 How It Works

1. **Push code** → GitHub Actions triggers
2. **Build app** → Creates production build
3. **Upload to cPanel** → Via FTP
4. **App is live** → At https://safrplus.dev

## 📁 Files Created

- ✅ `.github/workflows/cpanel-deploy-simple.yml` - Main workflow
- ✅ `.github/workflows/cpanel-deploy.yml` - Advanced workflow
- ✅ `GITHUB-ACTIONS-SETUP.md` - Detailed setup guide
- ✅ `CI-CD-QUICK-SETUP.md` - This checklist

## 🎯 Benefits

- ✅ **Automatic deployment** on every push
- ✅ **No manual uploads** needed
- ✅ **Version control** integration
- ✅ **Consistent deployments**
- ✅ **Easy rollbacks** via Git

---

**Once set up, just push code and it automatically deploys to cPanel!** 🚀 
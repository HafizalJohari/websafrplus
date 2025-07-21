# 🚀 GitHub Actions CI/CD Setup for cPanel

## 📋 Overview
This guide will help you set up automated deployment from GitHub to cPanel using GitHub Actions. Every time you push to your main branch, your app will automatically deploy to cPanel.

## 🔧 Setup Steps

### Step 1: Add GitHub Secrets

Go to your GitHub repository → Settings → Secrets and variables → Actions, then add these secrets:

#### For FTP Deployment (Recommended for most cPanel hosts):

| **Secret Name** | **Value** | **Description** |
|-----------------|-----------|-----------------|
| `CPANEL_FTP_SERVER` | `your-domain.com` | Your cPanel FTP server |
| `CPANEL_FTP_USERNAME` | `safrplus` | Your cPanel username |
| `CPANEL_FTP_PASSWORD` | `your-ftp-password` | Your cPanel FTP password |

#### For SSH Deployment (If your hosting supports SSH):

| **Secret Name** | **Value** | **Description** |
|-----------------|-----------|-----------------|
| `CPANEL_SSH_HOST` | `your-domain.com` | Your cPanel SSH host |
| `CPANEL_SSH_USERNAME` | `safrplus` | Your cPanel username |
| `CPANEL_SSH_KEY` | `your-private-ssh-key` | Your SSH private key |
| `CPANEL_SSH_PORT` | `22` | SSH port (usually 22) |

### Step 2: Get Your cPanel Credentials

#### FTP Credentials:
1. **Login to cPanel**
2. **Go to "FTP Accounts"**
3. **Create a new FTP account** or use your main account
4. **Note down:**
   - FTP Server: `your-domain.com`
   - Username: `safrplus`
   - Password: (your FTP password)

#### SSH Credentials (if available):
1. **Check if your hosting supports SSH**
2. **Go to "SSH Access" in cPanel**
3. **Generate SSH key pair**
4. **Add the public key to authorized_keys**
5. **Note down the private key**

### Step 3: Initial cPanel Setup

Before using GitHub Actions, you need to set up the Node.js app in cPanel once:

1. **Upload the `cpanel-deploy` folder** to your cPanel
2. **Go to "Setup Node.js App"**
3. **Create application with these settings:**
   - Node.js version: `22.16.0`
   - Application mode: `Production`
   - Application root: `/home/safrplus/public_html/cpanel-deploy`
   - Application URL: `safrplus.dev`
   - Application startup file: `npm start`

### Step 4: Test the Workflow

1. **Push a small change** to your main branch
2. **Go to Actions tab** in GitHub
3. **Watch the deployment** run automatically
4. **Check your website** at https://safrplus.dev

## 🔄 How It Works

### Automatic Deployment Process:
1. **You push code** to main/master branch
2. **GitHub Actions triggers** the workflow
3. **Builds your Next.js app** with production optimizations
4. **Creates cPanel deployment package**
5. **Uploads files** to cPanel via FTP/SSH
6. **Installs dependencies** and builds on server
7. **Your app is live** at https://safrplus.dev

### What Gets Deployed:
- ✅ Built Next.js application (`.next` folder)
- ✅ All your React components
- ✅ Static assets (images, CSS, etc.)
- ✅ cPanel-specific configuration files
- ✅ Production-optimized `package.json`

## 🔧 Troubleshooting

### Common Issues:

#### 1. FTP Connection Failed
- **Check FTP credentials** in GitHub Secrets
- **Verify FTP server** allows connections
- **Test FTP manually** first

#### 2. SSH Connection Failed
- **Check SSH key** format and permissions
- **Verify SSH access** is enabled on hosting
- **Test SSH connection** manually

#### 3. Build Errors
- **Check Node.js version** compatibility
- **Review build logs** in GitHub Actions
- **Test build locally** first

#### 4. App Not Starting on cPanel
- **Check cPanel Node.js app** configuration
- **Verify file permissions** (755 for scripts)
- **Check cPanel error logs**

### Manual Deployment Fallback:
If GitHub Actions fails, you can still deploy manually:
1. **Run the local deployment script**: `./cpanel-deploy.sh`
2. **Upload the `cpanel-deploy` folder** manually
3. **Restart the Node.js app** in cPanel

## 📊 Monitoring

### GitHub Actions Dashboard:
- **Go to Actions tab** in your GitHub repo
- **View deployment history** and logs
- **Check deployment status** for each push

### cPanel Monitoring:
- **Check "Setup Node.js App"** for app status
- **View error logs** in cPanel
- **Monitor resource usage**

## 🎯 Benefits

### Automated Workflow:
- ✅ **No manual uploads** needed
- ✅ **Consistent deployments** every time
- ✅ **Version control** integration
- ✅ **Rollback capability** via Git
- ✅ **Team collaboration** friendly

### Production Ready:
- ✅ **Optimized builds** for production
- ✅ **Security headers** included
- ✅ **Error handling** and logging
- ✅ **Performance optimizations**

---

**Your SafrPlus website will now automatically deploy to cPanel whenever you push changes to GitHub!** 🚀 
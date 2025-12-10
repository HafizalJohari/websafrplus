# FTP Deployment Guide for SAFR+ Website

This guide will help you deploy your SAFR+ website to any FTP server or shared hosting provider.

## 🚀 Quick Start

### 1. Prerequisites

- **FTP Credentials**: Host, username, password, and port
- **Shared Hosting Account**: Any provider (cPanel, Plesk, etc.)
- **Terminal Access**: Command line or SSH access

### 2. Setup FTP Configuration

1. Edit the `.ftpconfig` file with your credentials:
```bash
# FTP Configuration
FTP_HOST=your-domain.com
FTP_USER=your-username
FTP_PASS=your-password
FTP_PORT=21
FTP_PATH=public_html
```

### 3. Deploy

```bash
# Make the script executable
chmod +x ftp-deploy.sh

# Run deployment
./ftp-deploy.sh
```

## 📋 Detailed Steps

### Step 1: Get FTP Credentials

**From your hosting provider, you'll need:**
- FTP Host (e.g., `ftp.yourdomain.com` or `yourdomain.com`)
- FTP Username
- FTP Password
- FTP Port (usually 21)
- Remote directory (usually `public_html`)

### Step 2: Configure the Project

1. **Edit `.ftpconfig`**:
```bash
FTP_HOST=your-domain.com
FTP_USER=your-username
FTP_PASS=your-password
FTP_PORT=21
FTP_PATH=public_html
```

2. **Test FTP Connection** (optional):
```bash
# Using curl
curl -u your-username:your-password ftp://your-domain.com/

# Using lftp
lftp -u your-username,your-password your-domain.com
```

### Step 3: Build and Deploy

```bash
# Run the deployment script
./ftp-deploy.sh
```

The script will:
- ✅ Clean previous builds
- ✅ Install dependencies
- ✅ Build the project
- ✅ Create deployment package
- ✅ Upload to FTP server
- ✅ Configure .htaccess for routing

## 🌐 Hosting Provider Specific Instructions

### cPanel Hosting
- **FTP Path**: `public_html`
- **Domain**: Your domain name
- **Port**: 21

### Plesk Hosting
- **FTP Path**: `httpdocs`
- **Domain**: Your domain name
- **Port**: 21

### Custom VPS/Dedicated Server
- **FTP Path**: `/var/www/html` or your web root
- **Domain**: Your server IP or domain
- **Port**: 21 (or custom)

## 🔧 Manual Deployment (Alternative)

If the script doesn't work, you can deploy manually:

### 1. Build the Project
```bash
npm install
npm run build
```

### 2. Upload Files
Upload all contents of the `out` directory to your FTP server's web root.

### 3. Configure Server
Add the `.htaccess` file to your web root for proper routing.

## 🛠 Troubleshooting

### Common Issues

**1. FTP Connection Failed**
```bash
# Check credentials
curl -v -u username:password ftp://host.com/

# Test with different port
FTP_PORT=22  # Try SFTP port
```

**2. Routing Not Working**
- Ensure `.htaccess` is uploaded
- Check if mod_rewrite is enabled
- Verify file permissions (644 for files, 755 for directories)

**3. Images Not Loading**
- Check image paths in `public/` directory
- Verify file permissions
- Ensure images are uploaded to correct location

**4. Build Errors**
```bash
# Clear cache and rebuild
rm -rf .next out node_modules
npm install
npm run build
```

### File Permissions
```bash
# Set correct permissions
chmod 644 *.html *.css *.js
chmod 755 */
chmod 644 .htaccess
```

## 📁 Project Structure After Deployment

```
public_html/
├── index.html
├── about/
│   └── index.html
├── services/
│   └── index.html
├── clients/
│   └── index.html
├── contact/
│   └── index.html
├── _next/
│   └── static/
├── .htaccess
└── [other static files]
```

## 🔒 Security Considerations

1. **Keep `.ftpconfig` secure**:
   - Don't commit to version control
   - Use strong passwords
   - Consider using SFTP instead of FTP

2. **Server Security**:
   - Enable HTTPS
   - Set proper file permissions
   - Keep server software updated

3. **Backup Strategy**:
   - Regular backups of your website
   - Version control for source code
   - Database backups (if applicable)

## 🚀 Performance Optimization

The deployment includes:
- ✅ Gzip compression
- ✅ Browser caching
- ✅ Security headers
- ✅ Optimized static files
- ✅ Client-side routing

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section
2. Verify your FTP credentials
3. Test with a simple file upload first
4. Contact your hosting provider for FTP support

## 🔄 Continuous Deployment

For automated deployments, you can:
1. Set up GitHub Actions
2. Use webhooks
3. Schedule regular deployments
4. Use CI/CD pipelines

---

**Happy Deploying! 🎉** 
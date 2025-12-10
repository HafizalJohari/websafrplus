# SAFR+ Website FTP Deployment Guide

## 📦 Package Contents
This zip file contains a complete static website ready for FTP deployment.

### 🗂️ File Structure
```
out/
├── index.html                 # Homepage
├── about/                     # About page
├── services/                  # Services page
├── projects/                  # Projects page
├── blog/                      # Blog section
├── clients/                   # Clients page
├── contact/                   # Contact page
├── privacy/                   # Privacy policy
├── terms/                     # Terms of service
├── _next/                     # Next.js static assets
└── [images]                   # All website images
```

## 🚀 Deployment Instructions

### 1. Extract the Zip File
- Extract `safrpluswebsite-ftp-deploy.zip` to your local computer
- You'll get an `out` folder containing all website files

### 2. Upload to FTP Server
- Connect to your FTP server using any FTP client (FileZilla, WinSCP, etc.)
- Navigate to your website's root directory (usually `public_html` or `www`)
- Upload ALL contents from the `out` folder to your web server's root directory

### 3. Important Notes
- ✅ **Static Website**: This is a fully static website - no server-side processing required
- ✅ **All Assets Included**: Images, CSS, JavaScript, and fonts are all included
- ✅ **SEO Optimized**: All pages are pre-rendered for optimal search engine performance
- ✅ **Mobile Responsive**: Website works perfectly on all devices

### 4. File Permissions
Set the following permissions on your server:
- Directories: `755`
- Files: `644`
- `index.html`: `644`

### 5. Testing
After upload, test these pages:
- Homepage: `yourdomain.com/`
- About: `yourdomain.com/about/`
- Services: `yourdomain.com/services/`
- Projects: `yourdomain.com/projects/`
- Blog: `yourdomain.com/blog/`
- Contact: `yourdomain.com/contact/`

## 🔧 Technical Details

### Built With
- **Framework**: Next.js 15.2.4
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Static Export

### Features Included
- ✅ Responsive design
- ✅ Dark/Light mode support
- ✅ SEO optimization
- ✅ Fast loading times
- ✅ Modern UI/UX
- ✅ Blog system
- ✅ Contact forms
- ✅ Project showcase

## 📞 Support
If you encounter any issues during deployment, please contact the SAFR+ development team.

---
**Last Updated**: July 23, 2025
**Version**: 1.0.0 
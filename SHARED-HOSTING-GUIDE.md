# 🚀 Shared Hosting Deployment Guide

## 📋 Your Configuration Settings

Based on your hosting interface, here are the exact settings to use:

| Field | Value |
|-------|-------|
| **Node.js version** | `22.16.0 (recommended)` |
| **Application mode** | `Production` |
| **Application root** | `/home/username/public_html` (replace with your actual path) |
| **Application URL** | `safrplus.dev` |
| **Application startup file** | `npm start` |

## 📤 Deployment Steps

### Step 1: Upload Files
1. **Zip the `shared-hosting-deploy` folder** from your local machine
2. **Upload the zip file** to your hosting control panel
3. **Extract the files** in your hosting directory

### Step 2: Configure Hosting Settings
1. **Application Root**: Set to the folder where you extracted the files
   - Example: `/home/username/public_html/safrplus`
   
2. **Application Startup File**: `npm start`

3. **Application Mode**: `Production`

4. **Node.js Version**: `22.16.0`

### Step 3: Install Dependencies
If your hosting allows SSH access, run:
```bash
cd /path/to/your/app
npm install --production
```

### Step 4: Start the Application
The hosting platform should automatically start your app using `npm start`.

## 🔧 Troubleshooting

### If the app doesn't start:
1. Check the **Application Root** path is correct
2. Ensure **Application Startup File** is set to `npm start`
3. Verify Node.js version is 18+ (22.16.0 is perfect)
4. Check hosting logs for any error messages

### If you get permission errors:
1. Make sure the `start.sh` file has execute permissions
2. Contact your hosting provider to enable Node.js applications

### If the app starts but shows errors:
1. Check that all files were uploaded correctly
2. Verify the `.next` folder contains the build files
3. Ensure `package.json` is in the root directory

## 🌐 Access Your Website

Once deployed, your website will be available at:
**https://safrplus.dev**

## 📞 Support

If you encounter issues:
1. Check your hosting provider's Node.js documentation
2. Verify all configuration settings match the guide above
3. Contact your hosting provider's support team

---

**Note**: This deployment package is optimized for shared hosting environments and includes all necessary files for your Next.js application to run properly. 
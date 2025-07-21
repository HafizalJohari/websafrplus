# 🚀 cPanel Deployment Guide for SafrPlus Website

## 📋 Prerequisites
- cPanel hosting account with Node.js support
- Access to cPanel control panel
- Your domain: `safrplus.dev`

## 📤 Step-by-Step cPanel Deployment

### Step 1: Prepare Your Files
1. **Zip the `cpanel-deploy` folder** from your local machine
2. **Upload the zip file** to your cPanel File Manager
3. **Extract the files** in your `public_html` directory

### Step 2: Access cPanel Node.js Setup
1. **Login to your cPanel**
2. **Find "Setup Node.js App"** in the Software section
3. **Click "Create Application"**

### Step 3: Configure Node.js Application

Fill in the configuration exactly as follows:

| **Field** | **Value** |
|-----------|-----------|
| **Node.js version** | `22.16.0 (recommended)` |
| **Application mode** | `Production` |
| **Application root** | `/home/safrplus/public_html/cpanel-deploy` |
| **Application URL** | `safrplus.dev` |
| **Application startup file** | `npm start` |

**Important Notes:**
- Replace `username` with your actual cPanel username (safrplus)
- The path should point to where you extracted the `cpanel-deploy` folder
- Make sure the folder path is correct

### Step 4: Install Dependencies
After creating the Node.js app, you may need to install dependencies:

1. **Go to "Terminal" in cPanel** (if available)
2. **Navigate to your app directory:**
   ```bash
   cd public_html/cpanel-deploy
   ```
3. **Install dependencies:**
   ```bash
   npm install --production
   ```

### Step 5: Build the Application
1. **In the Terminal, run:**
   ```bash
   npm run build
   ```

### Step 6: Start the Application
1. **Go back to "Setup Node.js App"**
2. **Find your application**
3. **Click "Start" or "Restart"**

## 🔧 cPanel-Specific Configuration

### Environment Variables
If your cPanel supports environment variables, set:
- `NODE_ENV=production`
- `PORT=3000` (or the port assigned by cPanel)

### File Permissions
Make sure these files have proper permissions:
- `start.sh`: 755 (executable)
- All other files: 644

## 🌐 Access Your Website

Once deployed, your website will be available at:
**https://safrplus.dev**

## 🔧 Troubleshooting

### Common cPanel Issues:

#### 1. Application Won't Start
- **Check the Application Root path** - it must be exact
- **Verify Node.js version** is 18+ (22.16.0 is perfect)
- **Check cPanel error logs** in "Error Log" section

#### 2. Port Issues
- cPanel may assign a specific port
- Check the Node.js app configuration for the assigned port
- Update your application URL if needed

#### 3. File Permission Errors
- Use cPanel File Manager to set permissions
- `start.sh` should be executable (755)
- Other files should be readable (644)

#### 4. Build Errors
- Make sure all files were uploaded correctly
- Check that `package.json` is in the root directory
- Verify Node.js version compatibility

#### 5. Routing Issues
- The `.htaccess` file handles Next.js routing
- Make sure it was uploaded correctly
- Check if your hosting supports `.htaccess` files

### cPanel Error Logs
1. **Go to "Error Log" in cPanel**
2. **Look for Node.js related errors**
3. **Check the timestamp** to match your deployment time

## 📞 cPanel Support

If you encounter issues:
1. **Check your hosting provider's Node.js documentation**
2. **Contact your hosting provider's support**
3. **Verify your cPanel plan includes Node.js support**

## 🎯 Alternative: Static Export (If Node.js Fails)

If Node.js deployment doesn't work, you can create a static export:

1. **Update `next.config.mjs`:**
   ```javascript
   const nextConfig = {
     output: 'export',
     trailingSlash: true,
     images: {
       unoptimized: true
     }
   }
   ```

2. **Build static files:**
   ```bash
   npm run build
   ```

3. **Upload the `out` folder** to your `public_html`

---

**Note**: This guide is specifically optimized for cPanel hosting environments. The deployment package includes all necessary files and configurations for successful cPanel deployment. 
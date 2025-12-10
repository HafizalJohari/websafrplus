# cPanel Node.js Deployment Guide for SafrPlus Website

This guide will walk you through deploying your Next.js application to cPanel using Node.js.

## Prerequisites

Before starting, ensure your hosting provider has installed:
- **ea-apache24-mod-passenger** (for Passenger support)
- **ea-apache24-mod_env** 
- **ea-nodejs20** (or ea-nodejs18/ea-nodejs22)

Contact your hosting provider if these packages are not available.

## Step 1: Prepare Your Application

1. **Upload the cPanel-deploy folder** to your cPanel file manager
2. **Extract the files** in your public_html directory or a subdirectory
3. **Ensure the start.sh script is executable** (should already be done)

## Step 2: Access cPanel Node.js App Manager

1. **Log into your cPanel account**
2. **Navigate to "Node.js App Manager"** (usually in the "Software" section)
3. **Click "Create Application"**

## Step 3: Configure Your Node.js Application

Fill in the following details:

### Basic Configuration
- **Node.js version**: Select the latest available (20.x recommended)
- **Application mode**: Production
- **Application root**: `/home/username/public_html/your-app-folder`
- **Application URL**: `yourdomain.com` (or subdomain)
- **Application startup file**: `start.sh`
- **Passenger port**: Leave default (usually 3000)

### Environment Variables
Add these environment variables:
```
NODE_ENV=production
PORT=3000
```

### Advanced Settings
- **Passenger app type**: Node.js
- **Passenger app environment**: Production
- **Passenger app group**: Your username
- **Passenger app user**: Your username

## Step 4: Deploy Your Application

1. **Click "Create"** to deploy your application
2. **Wait for the deployment to complete** (this may take a few minutes)
3. **Check the application status** - it should show as "Running"

## Step 5: Configure Domain/Subdomain

### Option A: Deploy to Root Domain
1. **Point your domain** to the application directory
2. **Update DNS settings** if necessary
3. **Configure .htaccess** for proper routing

### Option B: Deploy to Subdomain
1. **Create a subdomain** in cPanel (e.g., app.yourdomain.com)
2. **Point the subdomain** to your application directory
3. **Update the application URL** in Node.js App Manager

## Step 6: Test Your Application

1. **Visit your domain/subdomain** to verify the application is running
2. **Check for any errors** in the cPanel error logs
3. **Test all major functionality** (navigation, forms, etc.)

## Troubleshooting Common Issues

### Application Won't Start
1. **Check the error logs** in cPanel
2. **Verify Node.js version** compatibility
3. **Ensure all dependencies** are installed
4. **Check file permissions** (755 for directories, 644 for files)

### Static Files Not Loading
1. **Verify .htaccess** is in the correct location
2. **Check file paths** in your application
3. **Ensure proper MIME types** are configured

### Routing Issues
1. **Verify .htaccess** configuration
2. **Check Next.js configuration** (next.config.mjs)
3. **Ensure proper base path** configuration

### Performance Issues
1. **Enable compression** in .htaccess
2. **Configure caching** for static assets
3. **Optimize images** and assets
4. **Consider using a CDN** for static files

## File Structure After Deployment

```
public_html/
├── your-app-folder/
│   ├── app/                    # Next.js app directory
│   ├── components/             # React components
│   ├── lib/                    # Utility functions
│   ├── public/                 # Static assets
│   ├── styles/                 # Global styles
│   ├── .htaccess              # Apache configuration
│   ├── next.config.mjs        # Next.js configuration
│   ├── package.json           # Dependencies
│   ├── start.sh               # Startup script
│   └── tsconfig.json          # TypeScript configuration
```

## Maintenance and Updates

### Updating Your Application
1. **Upload new files** to your application directory
2. **Restart the application** in Node.js App Manager
3. **Clear cache** if necessary

### Monitoring
1. **Check application logs** regularly
2. **Monitor resource usage** in cPanel
3. **Set up error notifications** if available

### Backup Strategy
1. **Regular backups** of your application files
2. **Database backups** (if applicable)
3. **Configuration backups** (package.json, etc.)

## Security Considerations

1. **Keep dependencies updated** regularly
2. **Use HTTPS** for all traffic
3. **Implement proper security headers**
4. **Regular security audits** of your application
5. **Monitor for suspicious activity**

## Performance Optimization

1. **Enable gzip compression**
2. **Optimize images** and assets
3. **Use CDN** for static content
4. **Implement caching strategies**
5. **Monitor and optimize database queries** (if applicable)

## Support and Resources

- **cPanel Documentation**: https://docs.cpanel.net/
- **Node.js Documentation**: https://nodejs.org/docs/
- **Next.js Documentation**: https://nextjs.org/docs
- **Hosting Provider Support**: Contact your hosting provider for specific issues

## Emergency Procedures

### Application Down
1. **Check Node.js App Manager** status
2. **Restart the application**
3. **Check error logs**
4. **Contact hosting support** if issues persist

### Data Loss
1. **Restore from backup**
2. **Check file permissions**
3. **Verify application configuration**
4. **Contact hosting support** for assistance

---

**Note**: This guide assumes you have basic familiarity with cPanel and web hosting. If you encounter issues, contact your hosting provider's support team for assistance. 
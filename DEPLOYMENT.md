# 🚀 Deployment Guide for SafrPlus Website

## Overview
This guide covers deploying your Next.js application to various platforms.

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Git repository set up

## Build Information
- **Framework**: Next.js 15.2.4
- **React Version**: 19
- **Build Output**: Standalone (optimized for production)
- **Port**: 3000 (configurable via PORT environment variable)

## Deployment Options

### 1. Traditional Node.js Hosting (Based on your interface)

#### Step 1: Prepare Your Application
```bash
# Build the application
npm run build

# Test the production build locally
npm start
```

#### Step 2: Upload to Hosting Platform
1. Upload your entire project folder to the hosting platform
2. Set the **Application Root** to your project directory
3. Set the **Application Startup File** to: `npm start`
4. Configure environment variables:
   - `NODE_ENV=production`
   - `PORT=3000` (or your platform's assigned port)

#### Step 3: Environment Variables
Add these to your hosting platform:
```
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://safrplus.dev
PORT=3000
```

### 2. Docker Deployment

#### Build Docker Image
```bash
docker build -t safrplus-website .
```

#### Run Docker Container
```bash
docker run -p 3000:3000 -e NODE_ENV=production safrplus-website
```

### 3. PM2 Deployment (Recommended for Node.js servers)

#### Install PM2
```bash
npm install -g pm2
```

#### Deploy with PM2
```bash
# Start the application
pm2 start ecosystem.config.js

# Monitor the application
pm2 monit

# View logs
pm2 logs safrplus-website
```

## File Structure for Deployment

```
safrpluswebsite/
├── .next/                 # Build output (generated)
├── public/               # Static assets
├── package.json          # Dependencies and scripts
├── next.config.mjs       # Next.js configuration
├── ecosystem.config.js   # PM2 configuration
├── Dockerfile           # Docker configuration
├── deploy.sh            # Deployment script
└── DEPLOYMENT.md        # This file
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `production` |
| `PORT` | Server port | `3000` |
| `NEXT_PUBLIC_APP_URL` | Public app URL | `https://safrplus.dev` |

## Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Check what's using port 3000
   lsof -i :3000
   
   # Kill the process or change PORT environment variable
   ```

2. **Build Errors**
   ```bash
   # Clear Next.js cache
   rm -rf .next
   
   # Reinstall dependencies
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Memory Issues**
   - Increase memory limit in your hosting platform
   - Use PM2 with memory limits: `max_memory_restart: '1G'`

### Performance Optimization

- ✅ Images are unoptimized (faster builds)
- ✅ TypeScript errors are ignored during build
- ✅ ESLint is ignored during build
- ✅ Compression enabled
- ✅ Powered-by header disabled

## Monitoring

### Health Check Endpoint
Your app will be available at: `https://safrplus.dev`

### Logs
- Application logs: Check your hosting platform's log viewer
- PM2 logs: `pm2 logs safrplus-website`
- Docker logs: `docker logs <container-id>`

## Security Considerations

- ✅ Powered-by header disabled
- ✅ Environment variables properly configured
- ✅ Production build optimizations enabled
- ✅ Standalone output for better security

## Support

If you encounter issues:
1. Check the logs for error messages
2. Verify environment variables are set correctly
3. Ensure all dependencies are installed
4. Test the build locally before deploying 
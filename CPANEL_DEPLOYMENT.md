# Simple cPanel Deployment Guide

## Your Website is Now Static!
Your application has been converted from TanStack Start (SSR) to a **static website**. This means you can deploy it just like your previous websites - simply upload the `dist` folder!

---

## Build Complete
Your static website has been built and is ready in the `dist` folder.

---

## Deployment Steps (3 Simple Steps)

### Step 1: Zip the dist Folder
1. Open File Explorer
2. Navigate to: `e:\Git hub\Aalayas interior`
3. Right-click on the `dist` folder
4. Select "Send to" → "Compressed (zipped) folder"
5. This creates `dist.zip`

### Step 2: Upload to cPanel
1. Log in to cPanel
2. Go to File Manager → public_html
3. Upload `dist.zip`
4. Right-click → Extract
5. Delete the zip file

### Step 3: That's It!
Your website is now live at your domain. No Node.js setup needed!

---

## What Changed
- **Before**: TanStack Start with Server-Side Rendering (required Node.js server)
- **After**: Static website with client-side routing (React Router)
- **Benefit**: Simple file upload deployment, no server configuration needed

---

## Important Notes
- This is now a **static website** - all routing happens in the browser
- All your pages, images, and assets are in the `dist` folder
- Just upload and it works - no special cPanel configuration needed

## Alternative: Manual Deployment via SSH

If you prefer SSH deployment:

```bash
# Upload files to server
scp -r dist username@yourserver.com:/path/to/application/

# SSH into server
ssh username@yourserver.com

# Navigate to application directory
cd /path/to/application/dist

# Install dependencies if needed
npm install --production

# Start the application
node server/index.mjs
```

## Important Notes

- The application is configured to run as a Node.js server (not Cloudflare Workers)
- Static assets are in `dist/public`
- The server entry point is `dist/server/index.mjs`
- Make sure your cPanel supports Node.js applications
- Check with your hosting provider about Node.js version support

## Key Difference from Your Previous Deployment
Your previous deployment was likely a **static website** (HTML/CSS/JS files) that could be simply uploaded and served directly. This TanStack Start application uses **Server-Side Rendering (SSR)** and requires a Node.js server to run. This is why you need to use cPanel's "Setup Node.js App" feature instead of just uploading files.

## Troubleshooting

If the application doesn't start:
1. Check the Node.js version compatibility
2. Review the application logs in cPanel
3. Ensure all environment variables are set correctly
4. Verify file permissions are correct (755 for directories, 644 for files)
5. Make sure the port assigned by cPanel is not blocked by firewall rules

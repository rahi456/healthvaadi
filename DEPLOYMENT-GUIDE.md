# Healthvadi Deployment Guide - Fixing 404 Errors

## Problem
After switching from HashRouter to BrowserRouter, all routes except the home page return 404 errors on the server.

## Solution
The server needs to be configured to handle Single Page Application (SPA) routing.

## cPanel Deployment Steps

### 1. Upload Files
- Upload the entire `dist` folder to your cPanel `public_html` directory
- Ensure all files are uploaded, including the `.htaccess` file

### 2. .htaccess Configuration
Copy this `.htaccess` file to your server (same folder as index.html):

```apache
# Healthvadi SPA Routing Configuration
RewriteEngine On

# Handle static assets (don't rewrite existing files or directories)
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]

# Handle specific file extensions (serve them directly)
RewriteCond %{REQUEST_URI} \.(css|js|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ [NC]
RewriteRule ^ - [L]

# Redirect all other requests to index.html for React Router
RewriteRule ^(.*)$ index.html [L,QSA]

# Fallback for directories
DirectoryIndex index.html
```

### 3. Verify File Permissions
- Ensure `.htaccess` has `644` permissions
- Ensure `index.html` has `644` permissions
- Ensure `assets` folder has `755` permissions

### 4. Check Apache Modules
Make sure these Apache modules are enabled on your server:
- `mod_rewrite` (required for URL rewriting)
- `mod_headers` (for security headers)
- `mod_deflate` (for compression)

### 5. Alternative: If .htaccess doesn't work

#### Option A: Subdirectory Deployment
If your app is in a subdirectory (e.g., `public_html/healthvadi/`):
1. Uncomment and set `RewriteBase /healthvadi/` in .htaccess
2. Update `base` in `index.html` if needed

#### Option B: cPanel Redirects
1. Go to cPanel → Domains → Redirects
2. Add temporary redirects for all routes to index.html
3. This is less ideal but can work as a fallback

### 6. Test the Routes
After deployment, test these URLs:
- `https://healthvadi.com/` (should work)
- `https://healthvadi.com/philosophy` (should work now)
- `https://healthvadi.com/join` (should work now)
- `https://healthvadi.com/system` (should work now)

## Troubleshooting

### If still getting 404s:
1. Check if `.htaccess` is being loaded (add `RewriteRule ^ test-rewrite - [L]` and test)
2. Contact your hosting provider to ensure `mod_rewrite` is enabled
3. Check server error logs for specific issues

### If images/CSS/JS not loading:
1. Verify file paths in `index.html`
2. Check if assets folder is uploaded correctly
3. Ensure file permissions are correct

### If API calls failing:
1. Update API URLs from `localhost:8000` to your actual domain
2. Check CORS configuration on your backend server

## Alternative: Use HashRouter
If SPA routing continues to cause issues, you can revert to HashRouter:
1. Change `BrowserRouter` back to `HashRouter` in `App.tsx`
2. Rebuild and redeploy
3. URLs will be `https://healthvadi.com/#/join` instead

## Contact Support
If issues persist, contact your hosting provider with:
- "I need mod_rewrite enabled for SPA routing"
- "My .htaccess file isn't working for URL rewriting"
- "I need to configure Apache for React Router SPA"

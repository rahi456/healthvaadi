# 🚀 Healthvadi cPanel Deployment Checklist

## ✅ Build Created Successfully!
**Build Time:** 1.31 seconds  
**Total Size:** ~252 KB (gzipped: ~72 KB)  
**JavaScript Bundle:** `index-nPkKRPnN.js` (248.80 KB)

## 📁 Files to Upload to cPanel:

### Main Files:
```
dist/
├── index.html (3.62 kB) ✅
├── .htaccess (SPA routing) ✅
├── assets/
│   └── index-nPkKRPnN.js (248.80 kB) ✅
├── images/
│   └── (all your image files) ✅
└── .gitkeep
```

## 🔧 cPanel Upload Steps:

### 1. Connect to cPanel
- Go to your cPanel dashboard
- Open **File Manager**

### 2. Navigate to Correct Location
- Go to `public_html` (for main domain)
- OR go to `public_html/yourdomain.com` (for addon domain)

### 3. Upload Files
- **Option A:** Upload entire `dist` folder
- **Option B:** Upload individual files from `dist` folder

### 4. Copy .htaccess File
- Copy `.htaccess` from project root to your upload folder
- **Must be in same folder as `index.html`**

### 5. Set File Permissions
- `.htaccess` → `644`
- `index.html` → `644`
- `assets/` folder → `755`
- `images/` folder → `755`

## ⚠️ Critical Configuration:

### .htaccess Content (Must Include):
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]
RewriteCond %{REQUEST_URI} \.(css|js|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ [NC]
RewriteRule ^ - [L]
RewriteRule ^(.*)$ index.html [L,QSA]
DirectoryIndex index.html
```

## 🧪 Test After Upload:

### URLs to Test:
- ✅ `https://healthvadi.com/` (home page)
- ✅ `https://healthvadi.com/philosophy` (philosophy page)
- ✅ `https://healthvadi.com/join` (join page)
- ✅ `https://healthvadi.com/system` (system page)
- ✅ `https://healthvadi.com/programs` (programs page)
- ✅ `https://healthvadi.com/centre` (centre page)

### What Should Work:
- ✅ Clean URLs without # symbol
- ✅ Navigation between pages
- ✅ Form submissions (if backend is configured)
- ✅ Images and assets loading
- ✅ Responsive design

## 🚨 Troubleshooting:

### If 404 Errors Appear:
1. Check `.htaccess` is in correct location
2. Verify `mod_rewrite` is enabled (contact hosting)
3. Check file permissions

### If Images Not Loading:
1. Verify `images/` folder is uploaded
2. Check image paths in HTML
3. Ensure folder permissions are `755`

### If CSS/JS Not Loading:
1. Check `assets/` folder is uploaded
2. Verify file paths in `index.html`
3. Check browser console for errors

## 🔄 API Configuration:

### Update API URLs:
After deployment, update API endpoints if needed:
- Change `localhost:8000` to your actual domain
- Example: `https://healthvadi.com/api/contacts/`

## 📞 Hosting Provider Support:

If issues persist, contact your hosting provider:
- "I need mod_rewrite enabled for React SPA routing"
- "My .htaccess file isn't working for URL rewriting"
- "Please ensure Apache allows .htaccess overrides"

## ✅ Deployment Complete!

Once all steps are done and tests pass, your Healthvadi application will be live with:
- Clean URLs without #
- Proper SPA routing
- Optimized performance
- All features working

🎉 **Your Healthvadi application is ready for production!**

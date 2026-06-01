#!/bin/bash

# Healthvadi Local Build Script (No Docker Required)

echo "🚀 Starting Healthvadi Local Build..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "💡 Install Node.js: https://nodejs.org/ or run: sudo apt install nodejs npm"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the application
echo "🔨 Building the application..."
npm run build

# Check if build was successful
if [ -d "dist" ]; then
    echo "✅ Build successful!"
    echo "📁 Build files are in the 'dist' directory"
    echo ""
    echo "🌐 To serve locally:"
    echo "npm install -g serve"
    echo "serve -s dist -p 3000"
    echo ""
    echo "📦 For server deployment:"
    echo "1. Upload the 'dist' folder to your server"
    echo "2. Configure your web server (Apache/Nginx) to serve from dist folder"
    echo "3. Ensure SPA routing is configured"
else
    echo "❌ Build failed!"
    exit 1
fi

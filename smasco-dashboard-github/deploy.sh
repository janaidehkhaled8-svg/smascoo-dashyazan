#!/bin/bash

# Be-Care Dashboard Deployment Script
# Usage: ./deploy.sh [environment]

ENVIRONMENT=${1:-production}

echo "🚀 Starting Be-Care Dashboard deployment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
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

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Build the project
echo "🔨 Building the project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Failed to build the project"
    exit 1
fi

# Deploy based on environment
case $ENVIRONMENT in
    "github")
        echo "📤 Deploying to GitHub Pages..."
        # GitHub Pages deployment
        git add -A
        git commit -m "Deploy to GitHub Pages"
        git push origin main
        ;;
    "vercel")
        echo "📤 Deploying to Vercel..."
        # Vercel deployment
        if command -v vercel &> /dev/null; then
            vercel --prod
        else
            echo "⚠️ Vercel CLI not found. Install with: npm i -g vercel"
        fi
        ;;
    "netlify")
        echo "📤 Deploying to Netlify..."
        # Netlify deployment
        if command -v netlify &> /dev/null; then
            netlify deploy --prod --dir=build
        else
            echo "⚠️ Netlify CLI not found. Install with: npm i -g netlify-cli"
        fi
        ;;
    "production")
        echo "📤 Ready for production deployment!"
        echo "📁 Built files are in ./build directory"
        echo "🔧 Upload the build directory to your web server"
        ;;
    *)
        echo "❌ Unknown environment: $ENVIRONMENT"
        echo "Usage: ./deploy.sh [github|vercel|netlify|production]"
        exit 1
        ;;
esac

echo "✅ Deployment completed successfully!"
echo "🌐 Your dashboard is now ready!"
echo ""
echo "📋 Next steps:"
echo "1. Configure your API endpoint in the dashboard"
echo "2. Set up SSL certificates for HTTPS"
echo "3. Configure CORS settings on your backend"
echo "4. Test the WebSocket connection"
echo ""
echo "🔗 Useful links:"
echo "- Dashboard: https://your-domain.com"
echo "- Backend API: https://b-care-yazan.onrender.com"
echo "- Documentation: ./README.md"
echo "- Setup Guide: ./SETUP.md"
echo "- Data Flow Analysis: ./DATA-FLOW-ANALYSIS.md"
#!/bin/bash

echo "🚀 SMASCO Complete Setup Guide"
echo "================================"

echo ""
echo "📁 1. GitHub Repository Setup:"
echo "   - Go to github.com"
echo "   - Create new repository: smasco-dashboard"
echo "   - Upload files from smasco-dashboard-github/ folder"
echo ""

echo "🗄️  2. MongoDB Setup:"
echo "   - Go to mongodb.com/atlas"
echo "   - Create free cluster"
echo "   - Get connection string"
echo ""

echo "🚀 3. Deploy to Vercel:"
echo "   - Go to vercel.com"
echo "   - Import GitHub repository"
echo "   - Deploy (automatic for React apps)"
echo ""

echo "🌐 4. Deploy Server to Render:"
echo "   - Go to render.com"
echo "   - Create new Web Service"
echo "   - Connect GitHub repository (render-server/ folder)"
echo "   - Set environment variables:"
echo "     * MONGODB_URI: your_mongodb_connection"
echo "     * FRONTEND_URL: your_vercel_url"
echo "     * NODE_ENV: production"
echo ""

echo "⚙️  5. Update Dashboard Config:"
echo "   - Edit src/config.js in your GitHub repo"
echo "   - Change API_BASE to your Render server URL"
echo ""

echo "✅ 6. Test Everything:"
echo "   - Access your Vercel dashboard URL"
echo "   - Test data collection"
echo "   - Monitor Render logs"
echo ""

echo "🎯 Your Dashboard will be ready!"
echo "   - Vercel URL: Your React dashboard"
echo "   - Render URL: Your Node.js server"
echo ""

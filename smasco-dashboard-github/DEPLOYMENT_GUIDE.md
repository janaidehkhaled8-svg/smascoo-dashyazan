# 🚀 SMASCO Dashboard Deployment Guide

## Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click "New Repository"
3. Name it: `smasco-dashboard`
4. Make it public or private as you prefer
5. Don't initialize with README (we have one)

## Step 2: Upload Files

```bash
# Clone your new repository
git clone https://github.com/YOUR_USERNAME/smasco-dashboard.git
cd smasco-dashboard

# Copy the files from the zip
# (Copy all files from smasco-dashboard-github/ to your repository)

# Add all files
git add .

# Commit
git commit -m "Initial commit: SMASCO Dashboard"

# Push to GitHub
git push origin main
```

## Step 3: Deploy to Vercel (Recommended)

1. Go to [Vercel](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will automatically detect it's a React app
5. Click "Deploy"

## Step 4: Setup MongoDB Database

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account
3. Create a new cluster
4. Get your connection string

## Step 5: Create Render Server

1. Go to [Render](https://render.com)
2. Sign up/Login
3. Click "New +"
4. Select "Web Service"
5. Connect your GitHub repository
6. Configure environment variables:
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: A random string for authentication
   - `NODE_ENV`: production

## Step 6: Update Dashboard Config

In `src/config.js`, update:
```javascript
export const API_BASE = "https://your-render-url.onrender.com";
```

## Step 7: Test Everything

1. Access your Vercel dashboard URL
2. Test login and data collection
3. Monitor logs on Render dashboard


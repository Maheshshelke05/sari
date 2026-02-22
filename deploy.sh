#!/bin/bash

echo "🚀 Starting Saree Shop Deployment..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build frontend
echo "🏗️ Building frontend..."
npm run build

# Start application with PM2
echo "▶️ Starting application..."
pm2 delete saree-shop 2>/dev/null || true
pm2 start ecosystem.config.js

# Save PM2 configuration
pm2 save

echo "✅ Deployment Complete!"
echo "🌐 Your website is running on port 3000"
echo "📊 Check status: pm2 status"
echo "📝 View logs: pm2 logs saree-shop"

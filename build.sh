#!/bin/bash

echo "🚀 Starting Healthvadi Docker Build..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! docker compose version &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "🛑 Stopping existing containers..."
docker compose down

echo "🔨 Building and starting containers..."
docker compose up --build -d

echo "✅ Checking container status..."
docker compose ps

echo "🎉 Healthvadi application is now built and running!"
echo "🌐 Access your app at: http://localhost"

echo ""
echo "To view logs:"
echo "docker compose logs -f"

echo "To stop:"
echo "docker compose down"

echo ""
echo "📦 To export the build for server deployment:"
echo "docker save healthvadi-app:latest > healthvadi-app.tar"
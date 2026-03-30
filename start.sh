#!/bin/bash

# BrainRocket AI Agent - Interactive Prototype Starter
# This script initializes and runs the React prototype defined in the strategy document.

echo "🚀 Starting BrainRocket AI Agent Prototype..."

# Navigate to prototype directory
cd prototype || { echo "❌ Prototype directory not found. Please run the setup first."; exit 1; }

# Check for node_modules
if [ ! -d "node_modules" ]; then
  echo "📦 Installing dependencies (this may take a minute)..."
  npm install --silent
fi

# Run the development server
echo "🌐 Prototype will be available at: http://localhost:5173"
npm run dev

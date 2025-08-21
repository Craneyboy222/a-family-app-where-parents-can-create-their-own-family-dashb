#!/bin/bash

# Setup script

# Install Node.js and npm
curl -sL https://deb.nodesource.com/setup_14.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
sudo apt-get install -y postgresql postgresql-contrib

# Install AWS CLI
sudo apt-get install -y awscli

# Install global npm packages
npm install -g pm2

# Setup environment variables
cp .env.example .env

# Install project dependencies
npm install

# Setup database
sudo -u postgres psql -c "CREATE DATABASE family_app;"

# Run database migrations
npm run migrate

# Seed the database
npm run seed

# Build the project
npm run build

# Start the application
pm2 start ecosystem.config.js

# Done
echo "Setup complete!"
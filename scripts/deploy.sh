#!/bin/bash

# Deployment script

# Build the project
npm run build

# Sync build files to S3
aws s3 sync ./build s3://your-s3-bucket-name --delete

# Update EC2 instance
ssh -i "your-key.pem" ec2-user@your-ec2-instance "cd /var/www/family-app && git pull && npm install && npm run migrate && pm2 reload ecosystem.config.js"

# Notify deployment success
echo "Deployment complete!"
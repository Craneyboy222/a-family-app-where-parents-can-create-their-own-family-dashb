#!/bin/bash

# Database migration script

# Run migrations
npx sequelize-cli db:migrate

# Done
echo "Database migration complete!"
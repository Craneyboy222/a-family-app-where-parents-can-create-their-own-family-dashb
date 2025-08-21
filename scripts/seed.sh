#!/bin/bash

# Database seeding script

# Run seeders
npx sequelize-cli db:seed:all

# Done
echo "Database seeding complete!"
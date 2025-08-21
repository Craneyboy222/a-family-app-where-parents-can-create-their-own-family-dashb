#!/bin/bash

# Test script

# Run unit tests
npm test

# Run lint checks
npm run lint

# Run security checks
npm audit

# Done
echo "Testing complete!"
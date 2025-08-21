#!/bin/bash

# Build script

# Clean previous builds
rm -rf ./build

# Build the application
npm run build

# Done
echo "Build complete!"
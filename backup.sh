#!/bin/bash

# Define the name of the output archive file
ARCHIVE_NAME="project_backup_$(date +%Y-%m-%d).tar.gz"

# Define the directories and files to include in the archive
INCLUDES="src public package.json server.js config .env"

# Create a tar.gz archive
tar -czvf $ARCHIVE_NAME $INCLUDES

echo "Backup created: $ARCHIVE_NAME"

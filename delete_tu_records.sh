#!/bin/bash

echo "Deleting all existing TU records..."

# Get all TU record IDs and delete them
curl -s -X GET "http://localhost:3001/api/guru" -H "Content-Type: application/json" | jq -r '.data[] | select(.role == "tu") | .id' | while read id; do
  echo "Deleting record ID: $id"
  curl -X DELETE "http://localhost:3001/api/guru?id=$id" \
    -H "Content-Type: application/json"
  echo ""
done

echo "Finished deleting all TU records!"
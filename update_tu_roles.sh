#!/bin/bash

echo "Updating role to 'tu' for tata usaha staff..."

# Get all guru data and filter for tata usaha positions
data=$(curl -s -X GET "http://localhost:3001/api/guru" -H "Content-Type: application/json")

# Extract IDs and data for tata usaha positions
echo "$data" | jq -r '.data[] | select(.jabatan | test("Kepala Tata Usaha|Bendahara|Operator|Sekretaris|Administrasi")) | "\(.id)|\(.nama)|\(.jenis_kelamin)|\(.jabatan)"' | while IFS='|' read -r id nama jenis_kelamin jabatan; do
  echo "Updating record ID: $id ($nama - $jabatan)"
  
  curl -X PUT "http://localhost:3001/api/guru" \
    -H "Content-Type: application/json" \
    -d "{\"id\": $id, \"nama\": \"$nama\", \"jenis_kelamin\": \"$jenis_kelamin\", \"jabatan\": \"$jabatan\", \"role\": \"tu\"}"
  
  echo ""
done

echo "Finished updating roles!"
#!/bin/bash

echo "Updating remaining tata usaha records..."

# Update each record individually
curl -X PUT "http://localhost:3001/api/guru" -H "Content-Type: application/json" -d '{"id": 14, "nama": "Ani Suryani", "jenis_kelamin": "P", "jabatan": "Petugas Kebersihan", "role": "tu"}' && echo ""

curl -X PUT "http://localhost:3001/api/guru" -H "Content-Type: application/json" -d '{"id": 15, "nama": "Rudi Hartono", "jenis_kelamin": "L", "jabatan": "Teknisi IT", "role": "tu"}' && echo ""

curl -X PUT "http://localhost:3001/api/guru" -H "Content-Type: application/json" -d '{"id": 16, "nama": "Bambang Sutrisno", "jenis_kelamin": "L", "jabatan": "Bendahara", "role": "tu"}' && echo ""

curl -X PUT "http://localhost:3001/api/guru" -H "Content-Type: application/json" -d '{"id": 17, "nama": "Lia Permata", "jenis_kelamin": "P", "jabatan": "Sekretaris", "role": "tu"}' && echo ""

curl -X PUT "http://localhost:3001/api/guru" -H "Content-Type: application/json" -d '{"id": 18, "nama": "Agus Setiawan", "jenis_kelamin": "L", "jabatan": "Petugas Inventaris", "role": "tu"}' && echo ""

curl -X PUT "http://localhost:3001/api/guru" -H "Content-Type: application/json" -d '{"id": 19, "nama": "Dewi Lestari", "jenis_kelamin": "P", "jabatan": "Petugas UKS", "role": "tu"}' && echo ""

curl -X PUT "http://localhost:3001/api/guru" -H "Content-Type: application/json" -d '{"id": 20, "nama": "Hendra Wijaya", "jenis_kelamin": "L", "jabatan": "Petugas Sarana", "role": "tu"}' && echo ""

echo "Finished updating all tata usaha records!"
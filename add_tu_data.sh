#!/bin/bash

echo "Menambahkan 10 data tata usaha dengan role 'tu'..."

# Data tata usaha 1
curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "198506152010012001",
    "nama": "Sari Dewi",
    "jenis_kelamin": "P",
    "tanggal_lahir": "1985-06-15",
    "alamat": "Jl. Administrasi No. 1, Bintan Timur",
    "no_hp": "081234567801",
    "email": "sari.dewi@sdn010.sch.id",
    "mata_pelajaran": "Administrasi",
    "jabatan": "Tata Usaha",
    "role": "tu",
    "tahun_masuk": 2010
  }'

echo -e "\n"

# Data tata usaha 2
curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "197512201995011002",
    "nama": "Joko Widodo",
    "jenis_kelamin": "L",
    "tanggal_lahir": "1975-12-20",
    "alamat": "Jl. Keamanan No. 5, Bintan Timur",
    "no_hp": "081234567802",
    "email": "joko.widodo@sdn010.sch.id",
    "mata_pelajaran": "Keamanan",
    "jabatan": "Penjaga Sekolah",
    "role": "tu",
    "tahun_masuk": 1995
  }'

echo -e "\n"

# Data tata usaha 3
curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "198203102008012003",
    "nama": "Ani Suryani",
    "jenis_kelamin": "P",
    "tanggal_lahir": "1982-03-10",
    "alamat": "Jl. Kebersihan No. 3, Bintan Timur",
    "no_hp": "081234567803",
    "email": "ani.suryani@sdn010.sch.id",
    "mata_pelajaran": "Kebersihan",
    "jabatan": "Petugas Kebersihan",
    "role": "tu",
    "tahun_masuk": 2008
  }'

echo -e "\n"

# Data tata usaha 4
curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "199505252020011004",
    "nama": "Rudi Hartono",
    "gelar": "A.Md",
    "jenis_kelamin": "L",
    "tanggal_lahir": "1995-05-25",
    "alamat": "Jl. Teknologi No. 7, Bintan Timur",
    "no_hp": "081234567804",
    "email": "rudi.hartono@sdn010.sch.id",
    "mata_pelajaran": "Teknologi Informasi",
    "jabatan": "Teknisi IT",
    "role": "tu",
    "tahun_masuk": 2020
  }'

echo -e "\n"

# Data tata usaha 5
curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "198801152012012005",
    "nama": "Maya Sari",
    "jenis_kelamin": "P",
    "tanggal_lahir": "1988-01-15",
    "alamat": "Jl. Perpustakaan No. 2, Bintan Timur",
    "no_hp": "081234567805",
    "email": "maya.sari@sdn010.sch.id",
    "mata_pelajaran": "Perpustakaan",
    "jabatan": "Pustakawan",
    "role": "tu",
    "tahun_masuk": 2012
  }'

echo -e "\n"

# Data tata usaha 6
curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "197908122005011006",
    "nama": "Bambang Sutrisno",
    "jenis_kelamin": "L",
    "tanggal_lahir": "1979-08-12",
    "alamat": "Jl. Keuangan No. 4, Bintan Timur",
    "no_hp": "081234567806",
    "email": "bambang.sutrisno@sdn010.sch.id",
    "mata_pelajaran": "Keuangan",
    "jabatan": "Bendahara",
    "role": "tu",
    "tahun_masuk": 2005
  }'

echo -e "\n"

# Data tata usaha 7
curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "199203182018012007",
    "nama": "Lia Permata",
    "jenis_kelamin": "P",
    "tanggal_lahir": "1992-03-18",
    "alamat": "Jl. Sekretariat No. 6, Bintan Timur",
    "no_hp": "081234567807",
    "email": "lia.permata@sdn010.sch.id",
    "mata_pelajaran": "Sekretariat",
    "jabatan": "Sekretaris",
    "role": "tu",
    "tahun_masuk": 2018
  }'

echo -e "\n"

# Data tata usaha 8
curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "198407252010011008",
    "nama": "Agus Setiawan",
    "jenis_kelamin": "L",
    "tanggal_lahir": "1984-07-25",
    "alamat": "Jl. Inventaris No. 8, Bintan Timur",
    "no_hp": "081234567808",
    "email": "agus.setiawan@sdn010.sch.id",
    "mata_pelajaran": "Inventaris",
    "jabatan": "Petugas Inventaris",
    "role": "tu",
    "tahun_masuk": 2010
  }'

echo -e "\n"

# Data tata usaha 9
curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "199011102015012009",
    "nama": "Dewi Lestari",
    "jenis_kelamin": "P",
    "tanggal_lahir": "1990-11-10",
    "alamat": "Jl. Kesehatan No. 9, Bintan Timur",
    "no_hp": "081234567809",
    "email": "dewi.lestari@sdn010.sch.id",
    "mata_pelajaran": "Kesehatan",
    "jabatan": "Petugas UKS",
    "role": "tu",
    "tahun_masuk": 2015
  }'

echo -e "\n"

# Data tata usaha 10
curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "198612052013011010",
    "nama": "Hendra Wijaya",
    "jenis_kelamin": "L",
    "tanggal_lahir": "1986-12-05",
    "alamat": "Jl. Sarana No. 10, Bintan Timur",
    "no_hp": "081234567810",
    "email": "hendra.wijaya@sdn010.sch.id",
    "mata_pelajaran": "Sarana Prasarana",
    "jabatan": "Petugas Sarana",
    "role": "tu",
    "tahun_masuk": 2013
  }'

echo -e "\n"
echo "Selesai menambahkan 10 data tata usaha!"
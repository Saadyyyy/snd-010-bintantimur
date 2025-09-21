#!/bin/bash

echo "Creating 10 new TU records with complete data..."

# Create 10 new TU records with complete information
curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "198501012010012001",
    "nama": "Siti Nurhaliza",
    "gelar": "S.Pd",
    "jenis_kelamin": "P",
    "tanggal_lahir": "1985-01-01",
    "alamat": "Jl. Merdeka No. 15, Jakarta",
    "no_hp": "081234567890",
    "email": "siti.nurhaliza@sekolah.sch.id",
    "jabatan": "Kepala Tata Usaha",
    "role": "tu",
    "tahun_masuk": 2010
  }' && echo ""

curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "198702152011012002",
    "nama": "Ahmad Fauzi",
    "gelar": "S.E",
    "jenis_kelamin": "L",
    "tanggal_lahir": "1987-02-15",
    "alamat": "Jl. Sudirman No. 22, Jakarta",
    "no_hp": "081234567891",
    "email": "ahmad.fauzi@sekolah.sch.id",
    "jabatan": "Bendahara",
    "role": "tu",
    "tahun_masuk": 2011
  }' && echo ""

curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "198903202012012003",
    "nama": "Rina Kartika",
    "gelar": "S.Kom",
    "jenis_kelamin": "P",
    "tanggal_lahir": "1989-03-20",
    "alamat": "Jl. Gatot Subroto No. 8, Jakarta",
    "no_hp": "081234567892",
    "email": "rina.kartika@sekolah.sch.id",
    "jabatan": "Operator Komputer",
    "role": "tu",
    "tahun_masuk": 2012
  }' && echo ""

curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "199004102013012004",
    "nama": "Budi Santoso",
    "gelar": "S.Sos",
    "jenis_kelamin": "L",
    "tanggal_lahir": "1990-04-10",
    "alamat": "Jl. Thamrin No. 12, Jakarta",
    "no_hp": "081234567893",
    "email": "budi.santoso@sekolah.sch.id",
    "jabatan": "Sekretaris",
    "role": "tu",
    "tahun_masuk": 2013
  }' && echo ""

curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "199105252014012005",
    "nama": "Maya Sari",
    "gelar": "S.Pd",
    "jenis_kelamin": "P",
    "tanggal_lahir": "1991-05-25",
    "alamat": "Jl. Kuningan No. 18, Jakarta",
    "no_hp": "081234567894",
    "email": "maya.sari@sekolah.sch.id",
    "jabatan": "Petugas Perpustakaan",
    "role": "tu",
    "tahun_masuk": 2014
  }' && echo ""

curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "199206302015012006",
    "nama": "Dedi Kurniawan",
    "gelar": "S.T",
    "jenis_kelamin": "L",
    "tanggal_lahir": "1992-06-30",
    "alamat": "Jl. Rasuna Said No. 25, Jakarta",
    "no_hp": "081234567895",
    "email": "dedi.kurniawan@sekolah.sch.id",
    "jabatan": "Teknisi IT",
    "role": "tu",
    "tahun_masuk": 2015
  }' && echo ""

curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "199307122016012007",
    "nama": "Sari Indah",
    "gelar": "S.Kep",
    "jenis_kelamin": "P",
    "tanggal_lahir": "1993-07-12",
    "alamat": "Jl. HR Rasuna Said No. 30, Jakarta",
    "no_hp": "081234567896",
    "email": "sari.indah@sekolah.sch.id",
    "jabatan": "Petugas UKS",
    "role": "tu",
    "tahun_masuk": 2016
  }' && echo ""

curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "199408182017012008",
    "nama": "Lestari Wulan",
    "jenis_kelamin": "P",
    "tanggal_lahir": "1994-08-18",
    "alamat": "Jl. Senayan No. 14, Jakarta",
    "no_hp": "081234567897",
    "email": "lestari.wulan@sekolah.sch.id",
    "jabatan": "Petugas Kebersihan",
    "role": "tu",
    "tahun_masuk": 2017
  }' && echo ""

curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "199509052018012009",
    "nama": "Rahmat Hidayat",
    "gelar": "S.Pd",
    "jenis_kelamin": "L",
    "tanggal_lahir": "1995-09-05",
    "alamat": "Jl. Kemang No. 20, Jakarta",
    "no_hp": "081234567898",
    "email": "rahmat.hidayat@sekolah.sch.id",
    "jabatan": "Petugas Sarana Prasarana",
    "role": "tu",
    "tahun_masuk": 2018
  }' && echo ""

curl -X POST "http://localhost:3001/api/guru" \
  -H "Content-Type: application/json" \
  -d '{
    "nip": "199610222019012010",
    "nama": "Fitri Ramadhani",
    "gelar": "S.E",
    "jenis_kelamin": "P",
    "tanggal_lahir": "1996-10-22",
    "alamat": "Jl. Blok M No. 16, Jakarta",
    "no_hp": "081234567899",
    "email": "fitri.ramadhani@sekolah.sch.id",
    "jabatan": "Petugas Inventaris",
    "role": "tu",
    "tahun_masuk": 2019
  }' && echo ""

echo "Selesai menambahkan 10 data tata usaha lengkap!"
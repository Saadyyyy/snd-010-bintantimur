/**
 * Migration: Insert Dummy Galeri Data
 * Description: Inserts dummy data for category_galery and galeri tables
 */

export const up = async (db) => {
  console.log('🔧 Inserting dummy data for galeri...');
  
  // Check if category_galery already has data
  const existingCategories = await db.query('SELECT COUNT(*) as count FROM category_galery');
  if (existingCategories[0].count === 0) {
    // Insert category_galery dummy data
    const categories = [
      ['Kegiatan Sekolah'],
      ['Prestasi Siswa'],
      ['Fasilitas Sekolah'],
      ['Ekstrakurikuler'],
      ['Acara Khusus']
    ];

    for (const category of categories) {
      await db.query(
        'INSERT INTO category_galery (category) VALUES (?)',
        category
      );
    }
    console.log('✅ Data dummy category_galery berhasil ditambahkan');
  }

  // Check if galeri already has data
  const existingGaleri = await db.query('SELECT COUNT(*) as count FROM galeri');
  if (existingGaleri[0].count === 0) {
    // Insert galeri dummy data
    const galeriData = [
      ['Upacara Bendera Senin', '/images/galeri/upacara-bendera.jpg', 1],
      ['Lomba Mewarnai Kelas 1-2', '/images/galeri/lomba-mewarnai.jpg', 1],
      ['Juara 1 Olimpiade Matematika', '/images/galeri/juara-matematika.jpg', 2],
      ['Juara 2 Lomba Baca Puisi', '/images/galeri/juara-puisi.jpg', 2],
      ['Perpustakaan Sekolah', '/images/galeri/perpustakaan.jpg', 3],
      ['Laboratorium Komputer', '/images/galeri/lab-komputer.jpg', 3],
      ['Kegiatan Pramuka', '/images/galeri/pramuka.jpg', 4],
      ['Latihan Tari Tradisional', '/images/galeri/tari-tradisional.jpg', 4],
      ['Perayaan Hari Kemerdekaan', '/images/galeri/hari-kemerdekaan.jpg', 5],
      ['Wisuda Kelas 6', '/images/galeri/wisuda-kelas6.jpg', 5],
      ['Kegiatan Belajar Mengajar', '/images/galeri/belajar-mengajar.jpg', 1],
      ['Piket Kebersihan Kelas', '/images/galeri/piket-kebersihan.jpg', 1],
      ['Juara 3 Lomba Cerdas Cermat', '/images/galeri/cerdas-cermat.jpg', 2],
      ['Ruang Kelas yang Nyaman', '/images/galeri/ruang-kelas.jpg', 3],
      ['Lapangan Olahraga', '/images/galeri/lapangan-olahraga.jpg', 3],
      ['Klub Sepak Bola', '/images/galeri/sepak-bola.jpg', 4],
      ['Pentas Seni Sekolah', '/images/galeri/pentas-seni.jpg', 5]
    ];

    for (const galeri of galeriData) {
      await db.query(
        'INSERT INTO galeri (title, image, category_galery_id) VALUES (?, ?, ?)',
        galeri
      );
    }
    console.log('✅ Data dummy galeri berhasil ditambahkan');
  }
  
  console.log('✅ Semua data dummy galeri berhasil ditambahkan');
};

export const down = async (db) => {
  console.log('🗑️ Removing dummy galeri data...');
  
  await db.query('DELETE FROM galeri');
  await db.query('DELETE FROM category_galery');
  
  console.log('✅ Data dummy galeri berhasil dihapus');
};

export const migrationName = '009_insert_dummy_galeri_data';
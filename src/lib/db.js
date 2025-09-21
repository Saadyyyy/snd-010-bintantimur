import mysql from 'mysql2/promise';

// Konfigurasi database
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'blog_sekolah',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  acquireTimeout: 60000,
  timeout: 60000,
  reconnect: true
};

// Membuat connection pool
const pool = mysql.createPool(dbConfig);

// Fungsi untuk test koneksi
export async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    return false;
  }
}

// Fungsi untuk menjalankan query
export async function query(sql, params = []) {
  try {
    const [results] = await pool.execute(sql, params);
    return results;
  } catch (error) {
    console.error('Database query error:', error);
    console.error('SQL:', sql);
    console.error('Params:', params);
    throw error;
  }
}

// Fungsi untuk menjalankan query dengan transaction
export async function transaction(queries) {
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();
    
    const results = [];
    for (const { sql, params } of queries) {
      const [result] = await connection.execute(sql, params);
      results.push(result);
    }
    
    await connection.commit();
    return results;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

// Fungsi untuk membuat database jika belum ada
export async function createDatabaseIfNotExists() {
  try {
    // Koneksi tanpa database untuk membuat database
    const tempConfig = { ...dbConfig };
    delete tempConfig.database;
    
    const tempPool = mysql.createPool(tempConfig);
    
    await tempPool.execute(`CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    console.log(`✅ Database '${dbConfig.database}' created or already exists`);
    
    await tempPool.end();
    return true;
  } catch (error) {
    console.error('❌ Failed to create database:', error.message);
    return false;
  }
}

// Fungsi untuk membuat tabel-tabel yang diperlukan
export async function createTables() {
  try {
    // Tabel categories
    await query(`
      CREATE TABLE IF NOT EXISTS categories (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        type VARCHAR(100) DEFAULT 'general',
        icon VARCHAR(10) DEFAULT '📝',
        slug VARCHAR(255) UNIQUE NOT NULL,
        color VARCHAR(7) DEFAULT '#6B7280',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_slug (slug),
        INDEX idx_type (type)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Tabel authors
    await query(`
      CREATE TABLE IF NOT EXISTS authors (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        role VARCHAR(100) NOT NULL,
        bio TEXT,
        avatar VARCHAR(500),
        phone VARCHAR(20),
        status ENUM('active', 'inactive') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_email (email),
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Tabel posts
    await query(`
      CREATE TABLE IF NOT EXISTS posts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(500) NOT NULL,
        slug VARCHAR(500) UNIQUE NOT NULL,
        content LONGTEXT NOT NULL,
        excerpt TEXT NOT NULL,
        thumbnail VARCHAR(500),
        category_id INT NOT NULL,
        tags JSON,
        author_id INT NOT NULL,
        status ENUM('draft', 'published', 'archived') DEFAULT 'draft',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        published_at TIMESTAMP NULL,
        FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT,
        FOREIGN KEY (author_id) REFERENCES authors(id) ON DELETE RESTRICT,
        INDEX idx_slug (slug),
        INDEX idx_status (status),
        INDEX idx_category (category_id),
        INDEX idx_author (author_id),
        INDEX idx_published_at (published_at),
        FULLTEXT idx_search (title, content, excerpt)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    console.log('✅ All tables created successfully');
    return true;
  } catch (error) {
    console.error('❌ Failed to create tables:', error.message);
    return false;
  }
}

// Fungsi untuk insert data dummy
export async function insertDummyData() {
  try {
    // Check jika sudah ada data
    const [existingCategories] = await pool.execute('SELECT COUNT(*) as count FROM categories');
    if (existingCategories[0].count > 0) {
      console.log('📝 Dummy data already exists, skipping...');
      return true;
    }

    // Insert categories
    const categories = [
      ['Prestasi', 'Pencapaian siswa dan sekolah', 'achievement', '🏆', 'prestasi', '#FFD700'],
      ['Program', 'Program-program sekolah', 'program', '📚', 'program', '#3B82F6'],
      ['Kegiatan', 'Kegiatan sekolah dan siswa', 'activity', '🎯', 'kegiatan', '#10B981'],
      ['Workshop', 'Workshop dan pelatihan', 'workshop', '🛠️', 'workshop', '#8B5CF6'],
      ['Seni', 'Kegiatan seni dan budaya', 'art', '🎨', 'seni', '#F59E0B'],
      ['Edukatif', 'Kegiatan edukatif dan pembelajaran', 'education', '🎓', 'edukatif', '#EF4444'],
      ['Pengumuman', 'Pengumuman resmi sekolah', 'announcement', '📢', 'pengumuman', '#6B7280']
    ];

    for (const category of categories) {
      await query(
        'INSERT INTO categories (name, description, type, icon, slug, color) VALUES (?, ?, ?, ?, ?, ?)',
        category
      );
    }

    // Insert authors
    const authors = [
      ['Budi Santoso', 'budi@sdn10bintantimur.sch.id', 'Kepala Sekolah', 'Kepala Sekolah dengan pengalaman 15 tahun dalam dunia pendidikan. Berkomitmen untuk meningkatkan kualitas pendidikan di SDN 10 Bintan Timur.', '/images/authors/budi-santoso.jpg', '+62 812-3456-7890', 'active'],
      ['Siti Nurhaliza', 'siti@sdn10bintantimur.sch.id', 'Guru Kelas', 'Guru kelas dengan spesialisasi dalam pembelajaran literasi dan numerasi. Aktif dalam pengembangan metode pembelajaran inovatif.', '/images/authors/siti-nurhaliza.jpg', '+62 813-4567-8901', 'active'],
      ['Ahmad Fauzi', 'ahmad@sdn10bintantimur.sch.id', 'Guru BK', 'Guru Bimbingan Konseling yang berpengalaman dalam menangani perkembangan psikologi anak dan remaja.', '/images/authors/ahmad-fauzi.jpg', '+62 814-5678-9012', 'active'],
      ['Dewi Sartika', 'dewi@sdn10bintantimur.sch.id', 'Guru Olahraga', 'Guru Pendidikan Jasmani yang aktif dalam pembinaan olahraga siswa dan kegiatan ekstrakurikuler.', '/images/authors/dewi-sartika.jpg', '+62 815-6789-0123', 'active'],
      ['Rudi Hartono', 'rudi@sdn10bintantimur.sch.id', 'Guru Seni', 'Guru Seni Budaya yang membina berbagai kegiatan seni dan budaya di sekolah.', '/images/authors/rudi-hartono.jpg', '+62 816-7890-1234', 'active']
    ];

    for (const author of authors) {
      await query(
        'INSERT INTO authors (name, email, role, bio, avatar, phone, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
        author
      );
    }

    // Insert posts
    const posts = [
      ['Prestasi Gemilang Siswa SDN 10 Bintan Timur di Olimpiade Matematika Nasional 2025', 'prestasi-olimpiade-matematika-nasional-2025', '<p>Siswa-siswi SDN 10 Bintan Timur kembali mengukir prestasi membanggakan di ajang Olimpiade Matematika Nasional 2025. Tim yang terdiri dari 5 siswa terpilih berhasil meraih berbagai medali.</p><p>Prestasi yang diraih antara lain: 2 medali emas, 2 medali perak, dan 1 medali perunggu. Pencapaian ini tidak lepas dari bimbingan intensif dari guru-guru matematika dan dukungan penuh dari pihak sekolah.</p><p>Kepala Sekolah menyampaikan apresiasi tinggi atas dedikasi siswa dan guru dalam mempersiapkan kompetisi ini.</p>', 'Siswa SDN 10 Bintan Timur meraih prestasi gemilang dengan 2 emas, 2 perak, dan 1 perunggu di Olimpiade Matematika Nasional 2025.', '/images/blog/olimpiade-matematika.jpg', 1, '["matematika", "olimpiade", "prestasi", "nasional"]', 1, 'published', '2024-12-15 09:00:00'],
      ['Program Literasi Digital untuk Siswa Kelas 4-6', 'program-literasi-digital-siswa-kelas-4-6', '<p>SDN 10 Bintan Timur meluncurkan program literasi digital yang inovatif untuk siswa kelas 4-6. Program ini bertujuan meningkatkan kemampuan siswa dalam menggunakan teknologi secara bijak dan produktif.</p><p>Materi yang diajarkan meliputi: penggunaan komputer dasar, internet sehat, keamanan digital, dan aplikasi pembelajaran online. Setiap siswa akan mendapat sertifikat setelah menyelesaikan program.</p><p>Program ini didukung oleh fasilitas laboratorium komputer yang baru dan tenaga pengajar yang kompeten.</p>', 'Program literasi digital diluncurkan untuk meningkatkan kemampuan teknologi siswa kelas 4-6 dengan materi komprehensif dan fasilitas modern.', '/images/blog/literasi-digital.jpg', 2, '["literasi", "digital", "teknologi", "program"]', 2, 'published', '2024-12-14 10:30:00'],
      ['Bakti Sosial Peduli Lingkungan: Aksi Bersih Pantai Bintan', 'bakti-sosial-peduli-lingkungan-bersih-pantai', '<p>Dalam rangka menumbuhkan kesadaran lingkungan, siswa-siswi SDN 10 Bintan Timur mengadakan aksi bakti sosial pembersihan pantai. Kegiatan ini diikuti oleh 150 siswa, guru, dan orang tua.</p><p>Hasil yang dicapai sangat menggembirakan: 200 kg sampah berhasil dikumpulkan, 50 bibit mangrove ditanam, dan area pantai sepanjang 2 km berhasil dibersihkan.</p><p>Kegiatan ini juga melibatkan penyuluhan tentang pentingnya menjaga kelestarian lingkungan laut dan dampak sampah plastik.</p>', 'Aksi bakti sosial pembersihan pantai berhasil mengumpulkan 200 kg sampah dan menanam 50 bibit mangrove dengan partisipasi 150 peserta.', '/images/blog/bakti-sosial-pantai.jpg', 3, '["bakti sosial", "lingkungan", "pantai", "mangrove"]', 3, 'published', '2024-12-13 08:00:00'],
      ['Workshop Parenting: Mendampingi Anak di Era Digital', 'workshop-parenting-mendampingi-anak-era-digital', '<p>SDN 10 Bintan Timur menyelenggarakan workshop parenting dengan tema "Mendampingi Anak di Era Digital". Workshop ini dihadiri oleh 80 orang tua siswa dan dipandu oleh psikolog anak berpengalaman.</p><p>Materi yang dibahas meliputi: cara mengatur screen time anak, mengenali tanda-tanda kecanduan gadget, komunikasi efektif dengan anak, dan strategi mendampingi belajar online.</p><p>Para orang tua mendapat panduan praktis dan modul yang dapat diterapkan di rumah.</p>', 'Workshop parenting dihadiri 80 orang tua dengan materi lengkap tentang mendampingi anak di era digital dan strategi komunikasi efektif.', '/images/blog/workshop-parenting.jpg', 4, '["workshop", "parenting", "digital", "orang tua"]', 3, 'published', '2024-12-12 14:00:00'],
      ['Pentas Seni dan Budaya: Melestarikan Warisan Nusantara', 'pentas-seni-budaya-melestarikan-warisan-nusantara', '<p>Pentas seni dan budaya tahunan SDN 10 Bintan Timur kembali digelar dengan tema "Melestarikan Warisan Nusantara". Acara ini menampilkan berbagai pertunjukan tradisional dari seluruh Indonesia.</p><p>Pertunjukan yang ditampilkan antara lain: tari Saman dari Aceh, tari Kecak dari Bali, musik angklung dari Jawa Barat, dan tari Zapin khas Kepulauan Riau.</p><p>Seluruh siswa terlibat aktif dalam persiapan dan pertunjukan, didampingi oleh guru seni dan budaya serta seniman lokal.</p>', 'Pentas seni budaya menampilkan tari Saman, Kecak, musik angklung, dan Zapin dengan partisipasi seluruh siswa untuk melestarikan warisan nusantara.', '/images/blog/pentas-seni-budaya.jpg', 5, '["seni", "budaya", "tradisional", "nusantara"]', 5, 'published', '2024-12-11 16:00:00'],
      ['Kunjungan Edukatif ke Museum Sejarah Kepulauan Riau', 'kunjungan-edukatif-museum-sejarah-kepulauan-riau', '<p>Siswa kelas 5 SDN 10 Bintan Timur melakukan kunjungan edukatif ke Museum Sejarah Kepulauan Riau. Kegiatan ini bertujuan mengenalkan sejarah dan budaya lokal kepada siswa.</p><p>Selama kunjungan, siswa mempelajari sejarah Kerajaan Riau-Lingga, perkembangan perdagangan maritim, dan kekayaan budaya Melayu. Mereka juga berkesempatan melihat koleksi artefak bersejarah.</p><p>Kegiatan ini dilengkapi dengan worksheet dan akan ditindaklanjuti dengan proyek penelitian sederhana tentang sejarah lokal.</p>', 'Kunjungan edukatif siswa kelas 5 ke Museum Sejarah Kepulauan Riau untuk mempelajari sejarah Kerajaan Riau-Lingga dan budaya Melayu.', '/images/blog/kunjungan-museum.jpg', 6, '["edukatif", "museum", "sejarah", "budaya lokal"]', 2, 'published', '2024-12-10 09:30:00'],
      ['Persiapan Ujian Akhir Semester: Tips dan Strategi Belajar Efektif', 'persiapan-ujian-akhir-semester-tips-strategi-belajar', '<p>Menjelang ujian akhir semester, SDN 10 Bintan Timur memberikan panduan belajar efektif untuk siswa dan orang tua. Tim guru telah menyiapkan strategi pembelajaran yang komprehensif.</p><p>Tips yang diberikan meliputi: pembuatan jadwal belajar yang terstruktur, teknik mengulang materi, cara mengatasi stress ujian, dan pentingnya istirahat yang cukup.</p><p>Sekolah juga menyediakan bimbingan belajar tambahan dan konsultasi dengan guru mata pelajaran untuk siswa yang membutuhkan.</p>', 'Panduan persiapan ujian akhir semester dengan tips belajar efektif, jadwal terstruktur, dan bimbingan tambahan dari guru.', '/images/blog/persiapan-ujian.jpg', 7, '["ujian", "belajar", "tips", "semester"]', 1, 'published', '2024-12-09 11:00:00']
    ];

    for (const post of posts) {
      await query(
        'INSERT INTO posts (title, slug, content, excerpt, thumbnail, category_id, tags, author_id, status, published_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        post
      );
    }

    console.log('✅ Dummy data inserted successfully');
    return true;
  } catch (error) {
    console.error('❌ Failed to insert dummy data:', error.message);
    return false;
  }
}

// Fungsi untuk inisialisasi database lengkap
export async function initializeDatabase() {
  console.log('🚀 Initializing database...');
  
  const dbCreated = await createDatabaseIfNotExists();
  if (!dbCreated) return false;
  
  const connected = await testConnection();
  if (!connected) return false;
  
  const tablesCreated = await createTables();
  if (!tablesCreated) return false;
  
  const dummyInserted = await insertDummyData();
  if (!dummyInserted) return false;
  
  console.log('🎉 Database initialization completed successfully!');
  return true;
}

export default pool;
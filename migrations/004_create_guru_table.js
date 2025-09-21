/**
 * Migration: Create Guru Table
 * Description: Creates guru (teacher) table with all required fields
 */

export const up = async (db) => {
  console.log('🔧 Creating guru table...');
  
  const createGuruTable = `
    CREATE TABLE IF NOT EXISTS guru (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nip VARCHAR(50) UNIQUE,
      nama VARCHAR(255) NOT NULL,
      gelar VARCHAR(100),
      jenis_kelamin CHAR(1) CHECK (jenis_kelamin IN ('L', 'P')) NOT NULL,
      tanggal_lahir DATE,
      alamat TEXT,
      no_hp VARCHAR(20),
      email VARCHAR(255) UNIQUE,
      mata_pelajaran VARCHAR(255),
      foto VARCHAR(500),
      jabatan VARCHAR(100),

      tahun_masuk INT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `;
  
  await db.query(createGuruTable);
  
  console.log('✅ Tabel guru berhasil dibuat');
};

export const down = async (db) => {
  console.log('🗑️ Removing guru table...');
  
  await db.query('DROP TABLE IF EXISTS guru');
  
  console.log('✅ Tabel guru berhasil dihapus');
};

export const migrationName = '004_create_guru_table';
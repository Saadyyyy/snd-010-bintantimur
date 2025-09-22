/**
 * Migration: Create Galeri Table
 * Description: Creates galeri table with id, title, image, category_galery_id, and timestamp fields
 */

export const up = async (db) => {
  console.log('🔧 Creating galeri table...');
  
  const createGaleriTable = `
    CREATE TABLE IF NOT EXISTS galeri (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      image VARCHAR(500) NOT NULL,
      category_galery_id INT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      deleted_at TIMESTAMP NULL DEFAULT NULL,
      FOREIGN KEY (category_galery_id) REFERENCES category_galery(id) ON DELETE RESTRICT,
      INDEX idx_category_galery_id (category_galery_id),
      INDEX idx_deleted_at (deleted_at)
    )
  `;

  await db.query(createGaleriTable);
  
  console.log('✅ Tabel galeri berhasil dibuat');
};

export const down = async (db) => {
  console.log('🗑️ Removing galeri table...');
  
  await db.query('DROP TABLE IF EXISTS galeri');
  
  console.log('✅ Tabel galeri berhasil dihapus');
};

export const migrationName = '008_create_galeri_table';
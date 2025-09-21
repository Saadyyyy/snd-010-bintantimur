/**
 * Migration: Create Category Galery Table
 * Description: Creates category_galery table with uuid, category, and timestamp fields
 */

export const up = async (db) => {
  console.log('🔧 Creating category_galery table...');
  
  const createCategoryGaleryTable = `
    CREATE TABLE IF NOT EXISTS category_galery (
      id INT AUTO_INCREMENT PRIMARY KEY,
      category VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      deleted_at TIMESTAMP NULL DEFAULT NULL
    )
  `;

  await db.query(createCategoryGaleryTable);
  
  console.log('✅ Tabel category_galery berhasil dibuat');
};

export const down = async (db) => {
  console.log('🗑️ Removing category_galery table...');
  
  await db.query('DROP TABLE IF EXISTS category_galery');
  
  console.log('✅ Tabel category_galery berhasil dihapus');
};

export const migrationName = '006_create_category_galery_table';
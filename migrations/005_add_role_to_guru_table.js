/**
 * Migration: Add Role Field to Guru Table
 * Description: Adds role field to distinguish between guru and tata usaha (tu)
 */

export const up = async (db) => {
  console.log('🔧 Adding role field to guru table...');
  
  const addRoleField = `
    ALTER TABLE guru 
    ADD COLUMN role ENUM('guru', 'tu') NOT NULL DEFAULT 'guru' 
    AFTER jabatan
  `;
  
  await db.query(addRoleField);
  
  console.log('✅ Field role berhasil ditambahkan ke tabel guru');
};

export const down = async (db) => {
  console.log('🗑️ Removing role field from guru table...');
  
  await db.query('ALTER TABLE guru DROP COLUMN role');
  
  console.log('✅ Field role berhasil dihapus dari tabel guru');
};

export const migrationName = '005_add_role_to_guru_table';
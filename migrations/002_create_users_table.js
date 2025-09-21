/**
 * Migration: Create Users Table
 * Description: Creates users table with userid, username, and created_at fields
 */

export const up = async (db) => {
  console.log('🔧 Creating users table...');
  
  const createUsersTable = `
    CREATE TABLE IF NOT EXISTS users (
      userid INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(255) NOT NULL UNIQUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      
      INDEX idx_username (username),
      INDEX idx_created_at (created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `;
  
  await db.query(createUsersTable);
  console.log('✅ Users table created successfully');
};

export const down = async (db) => {
  console.log('🗑️ Dropping users table...');
  
  const dropUsersTable = `DROP TABLE IF EXISTS users;`;
  
  await db.query(dropUsersTable);
  console.log('✅ Users table dropped successfully');
};

export const migrationName = '002_create_users_table';
/**
 * Migration: Add Password Column to Users Table
 * Description: Adds password column to existing users table
 */

export const up = async (db) => {
  console.log('🔧 Adding password column to users table...');
  
  const addPasswordColumn = `
    ALTER TABLE users 
    ADD COLUMN password VARCHAR(255) NOT NULL DEFAULT '';
  `;
  
  await db.query(addPasswordColumn);
  console.log('✅ Password column added successfully');
};

export const down = async (db) => {
  console.log('🗑️ Removing password column from users table...');
  
  const removePasswordColumn = `
    ALTER TABLE users 
    DROP COLUMN password;
  `;
  
  await db.query(removePasswordColumn);
  console.log('✅ Password column removed successfully');
};

export const migrationName = '003_add_password_to_users';
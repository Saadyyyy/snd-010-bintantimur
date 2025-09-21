/**
 * Migration: Add Status Column to Posts Table
 * Description: Adds status column to posts table for draft/published functionality
 */

export const up = async (db) => {
  console.log('🔧 Adding status column to posts table...');
  
  const addStatusColumn = `
    ALTER TABLE posts 
    ADD COLUMN status ENUM('draft', 'published') NOT NULL DEFAULT 'draft' 
    AFTER tags
  `;
  
  await db.query(addStatusColumn);
  console.log('✅ Status column added successfully to posts table');
};

export const down = async (db) => {
  console.log('🗑️ Removing status column from posts table...');
  
  const removeStatusColumn = `
    ALTER TABLE posts 
    DROP COLUMN status;
  `;
  
  await db.query(removeStatusColumn);
  console.log('✅ Status column removed successfully from posts table');
};

export const migrationName = '007_add_status_to_posts_table';
/**
 * Migration: Create Posts Table
 * Created: 2024-01-20
 */

export const up = async (db) => {
  const createPostsTable = `
    CREATE TABLE IF NOT EXISTS posts (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      slug VARCHAR(255) NOT NULL UNIQUE,
      content LONGTEXT NOT NULL,
      excerpt TEXT,
      thumbnail VARCHAR(500),
      tags JSON,
      published_at TIMESTAMP NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      
      INDEX idx_slug (slug),
      INDEX idx_published_at (published_at),
      INDEX idx_created_at (created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `;

  await db.query(createPostsTable);
  console.log('✅ Posts table created successfully');
};

export const down = async (db) => {
  const dropPostsTable = `DROP TABLE IF EXISTS posts;`;
  
  await db.query(dropPostsTable);
  console.log('✅ Posts table dropped successfully');
};

export const migrationName = '001_create_posts_table';
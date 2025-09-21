#!/usr/bin/env node

import { query } from './src/lib/db.js';

async function createMigrationsTable() {
  try {
    console.log('🔧 Creating migrations table...');
    
    const createMigrationsTable = `
      CREATE TABLE IF NOT EXISTS migrations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        migration VARCHAR(255) NOT NULL,
        batch INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_migration (migration),
        INDEX idx_batch (batch)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `;

    await query(createMigrationsTable);
    console.log('✅ Migrations table created successfully');
    
  } catch (error) {
    console.error('❌ Error creating migrations table:', error.message);
    process.exit(1);
  }
  
  process.exit(0);
}

createMigrationsTable();
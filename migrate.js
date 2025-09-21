#!/usr/bin/env node

import MigrationRunner from './lib/migration.js';
import { testConnection } from './src/lib/db.js';

const runner = new MigrationRunner();

async function main() {
  const command = process.argv[2];
  
  // Test database connection first
  console.log('🔌 Testing database connection...');
  const isConnected = await testConnection();
  
  if (!isConnected) {
    console.error('❌ Database connection failed. Please check your configuration.');
    process.exit(1);
  }

  try {
    switch (command) {
      case 'migrate':
      case 'up':
        await runner.migrate();
        break;
        
      case 'rollback':
      case 'down':
        await runner.rollback();
        break;
        
      case 'status':
        await runner.status();
        break;
        
      default:
        console.log('📚 Migration Commands:');
        console.log('=====================');
        console.log('node migrate.js migrate   - Run pending migrations');
        console.log('node migrate.js rollback  - Rollback last batch');
        console.log('node migrate.js status    - Show migration status');
        console.log('');
        console.log('Aliases:');
        console.log('node migrate.js up        - Same as migrate');
        console.log('node migrate.js down      - Same as rollback');
        break;
    }
  } catch (error) {
    console.error('❌ Migration error:', error.message);
    process.exit(1);
  }
}

main();
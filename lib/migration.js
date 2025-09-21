import { query } from '../src/lib/db.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class MigrationRunner {
  constructor() {
    this.migrationsPath = path.join(__dirname, '../migrations');
  }

  /**
   * Get all migration files
   */
  async getMigrationFiles() {
    try {
      const files = fs.readdirSync(this.migrationsPath);
      return files
        .filter(file => file.endsWith('.js'))
        .sort(); // Sort to ensure proper order
    } catch (error) {
      console.error('Error reading migrations directory:', error);
      return [];
    }
  }

  /**
   * Get executed migrations from database
   */
  async getExecutedMigrations() {
    try {
      const migrations = await query('SELECT migration FROM migrations ORDER BY id');
      return migrations.map(m => m.migration);
    } catch (error) {
      console.error('Error getting executed migrations:', error);
      return [];
    }
  }

  /**
   * Record migration execution
   */
  async recordMigration(migrationName, batch) {
    await query(
      'INSERT INTO migrations (migration, batch) VALUES (?, ?)',
      [migrationName, batch]
    );
  }

  /**
   * Remove migration record
   */
  async removeMigrationRecord(migrationName) {
    await query('DELETE FROM migrations WHERE migration = ?', [migrationName]);
  }

  /**
   * Get next batch number
   */
  async getNextBatch() {
    const result = await query('SELECT MAX(batch) as maxBatch FROM migrations');
    return (result[0]?.maxBatch || 0) + 1;
  }

  /**
   * Run pending migrations
   */
  async migrate() {
    console.log('🚀 Starting migration process...');
    
    const migrationFiles = await this.getMigrationFiles();
    const executedMigrations = await this.getExecutedMigrations();
    
    const pendingMigrations = migrationFiles.filter(
      file => !executedMigrations.includes(file.replace('.js', ''))
    );

    if (pendingMigrations.length === 0) {
      console.log('✅ No pending migrations found');
      return;
    }

    const batch = await this.getNextBatch();
    console.log(`📦 Running ${pendingMigrations.length} migrations in batch ${batch}`);

    for (const migrationFile of pendingMigrations) {
      try {
        console.log(`⏳ Running migration: ${migrationFile}`);
        
        const migrationPath = path.join(this.migrationsPath, migrationFile);
        const migration = await import(`file://${migrationPath}`);
        
        // Create a database wrapper
        const dbWrapper = {
          query: async (sql, params = []) => {
            return await query(sql, params);
          }
        };

        // Execute the up function
        await migration.up(dbWrapper);
        
        // Record the migration
        const migrationName = migrationFile.replace('.js', '');
        await this.recordMigration(migrationName, batch);
        
        console.log(`✅ Migration completed: ${migrationFile}`);
      } catch (error) {
        console.error(`❌ Migration failed: ${migrationFile}`, error);
        throw error;
      }
    }

    console.log('🎉 All migrations completed successfully!');
  }

  /**
   * Rollback last batch of migrations
   */
  async rollback() {
    console.log('🔄 Starting rollback process...');
    
    // Get the last batch
    const lastBatchResult = await query('SELECT MAX(batch) as maxBatch FROM migrations');
    const lastBatch = lastBatchResult[0]?.maxBatch;
    
    if (!lastBatch) {
      console.log('✅ No migrations to rollback');
      return;
    }

    // Get migrations from last batch
    const migrationsToRollback = await query(
      'SELECT migration FROM migrations WHERE batch = ? ORDER BY id DESC',
      [lastBatch]
    );

    console.log(`📦 Rolling back ${migrationsToRollback.length} migrations from batch ${lastBatch}`);

    for (const migrationRecord of migrationsToRollback) {
      try {
        const migrationFile = `${migrationRecord.migration}.js`;
        console.log(`⏳ Rolling back migration: ${migrationFile}`);
        
        const migrationPath = path.join(this.migrationsPath, migrationFile);
        const migration = await import(`file://${migrationPath}`);
        
        // Create a database wrapper
        const dbWrapper = {
          query: async (sql, params = []) => {
            return await query(sql, params);
          }
        };

        // Execute the down function
        await migration.down(dbWrapper);
        
        // Remove the migration record
        await this.removeMigrationRecord(migrationRecord.migration);
        
        console.log(`✅ Rollback completed: ${migrationFile}`);
      } catch (error) {
        console.error(`❌ Rollback failed: ${migrationRecord.migration}`, error);
        throw error;
      }
    }

    console.log('🎉 Rollback completed successfully!');
  }

  /**
   * Show migration status
   */
  async status() {
    console.log('📊 Migration Status:');
    console.log('==================');
    
    const migrationFiles = await this.getMigrationFiles();
    const executedMigrations = await this.getExecutedMigrations();
    
    for (const file of migrationFiles) {
      const migrationName = file.replace('.js', '');
      const status = executedMigrations.includes(migrationName) ? '✅ Executed' : '⏳ Pending';
      console.log(`${status} - ${file}`);
    }
    
    console.log('==================');
    console.log(`Total migrations: ${migrationFiles.length}`);
    console.log(`Executed: ${executedMigrations.length}`);
    console.log(`Pending: ${migrationFiles.length - executedMigrations.length}`);
  }
}

export default MigrationRunner;
import { NextResponse } from 'next/server';
import { initializeDatabase, testConnection } from '@/lib/db';

export async function GET() {
  try {
    console.log('🔄 Starting database initialization...');
    
    const success = await initializeDatabase();
    
    if (success) {
      return NextResponse.json({
        success: true,
        message: 'Database initialized successfully!',
        details: {
          database: 'blog_sekolah',
          tables: ['categories', 'authors', 'posts'],
          dummy_data: 'inserted'
        }
      });
    } else {
      return NextResponse.json({
        error: 'Failed to initialize database',
        details: 'Check server logs for more information'
      }, { status: 500 });
    }
  } catch (error) {
    console.error('Database initialization error:', error);
    return NextResponse.json({
      error: 'Database initialization failed',
      details: error.message
    }, { status: 500 });
  }
}

export async function POST() {
  try {
    const connected = await testConnection();
    
    if (connected) {
      return NextResponse.json({
        success: true,
        message: 'Database connection test successful',
        timestamp: new Date().toISOString()
      });
    } else {
      return NextResponse.json({
        error: 'Database connection failed',
        details: 'Unable to connect to MySQL database'
      }, { status: 500 });
    }
  } catch (error) {
    console.error('Database connection test error:', error);
    return NextResponse.json({
      error: 'Database connection test failed',
      details: error.message
    }, { status: 500 });
  }
}
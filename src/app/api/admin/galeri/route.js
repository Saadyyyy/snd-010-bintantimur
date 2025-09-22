import { query } from '../../../../lib/db.js';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 10;
    const category_id = searchParams.get('category_id');
    const search = searchParams.get('search');
    
    const offset = (page - 1) * limit;
    
    // Build WHERE clause and parameters
    let whereClause = 'WHERE g.deleted_at IS NULL';
    let queryParams = [];
    
    if (category_id) {
      whereClause += ' AND g.category_galery_id = ?';
      queryParams.push(parseInt(category_id));
    }
    
    if (search) {
      whereClause += ' AND g.title LIKE ?';
      queryParams.push(`%${search}%`);
    }

    console.log('Fetching galeri data with params:', { page, limit, category_id, search });

    // Get total count
    const countQuery = `
      SELECT COUNT(*) as total 
      FROM galeri g 
      ${whereClause}
    `;
    console.log('Count query:', countQuery, queryParams);
    const countResult = await query(countQuery, queryParams);
    const total = countResult[0].total;
    
    // Get data with pagination - use separate query without complex joins if needed
    const dataQuery = `
      SELECT 
        g.id,
        g.title,
        g.image,
        g.category_galery_id,
        g.created_at,
        g.updated_at,
        g.deleted_at,
        c.category as category_name
      FROM galeri g
      LEFT JOIN category_galery c ON g.category_galery_id = c.id
      ${whereClause}
      ORDER BY g.created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `;
    
    console.log('Data query:', dataQuery, queryParams);
    const result = await query(dataQuery, queryParams);
    console.log('Query result:', result);
    
    return Response.json({
      success: true,
      data: result,
      pagination: {
        current_page: page,
        per_page: limit,
        total: total,
        total_pages: Math.ceil(total / limit),
        has_next: page < Math.ceil(total / limit),
        has_prev: page > 1
      }
    });
  } catch (error) {
    console.error('Error fetching galeri:', error);
    return Response.json(
      { error: 'Failed to fetch galeri data', details: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { title, image, category_galery_id } = await request.json();

    // Validate required fields
    if (!title || !image || !category_galery_id) {
      return Response.json(
        { error: 'Title, image, dan category_galery_id wajib diisi' },
        { status: 400 }
      );
    }

    // Check if category exists
    const categoryExists = await query(
      'SELECT id FROM category_galery WHERE id = ? AND deleted_at IS NULL', 
      [category_galery_id]
    );
    
    if (categoryExists.length === 0) {
      return Response.json(
        { error: 'Kategori galeri tidak ditemukan' },
        { status: 400 }
      );
    }

    // Insert new galeri
    const result = await query(
      'INSERT INTO galeri (title, image, category_galery_id) VALUES (?, ?, ?)',
      [title, image, category_galery_id]
    );

    // Get the created record
    const newRecord = await query(
      `SELECT 
        g.id,
        g.title,
        g.image,
        g.category_galery_id,
        g.created_at,
        g.updated_at,
        g.deleted_at,
        c.category as category_name
      FROM galeri g
      LEFT JOIN category_galery c ON g.category_galery_id = c.id
      WHERE g.id = ?`,
      [result.insertId]
    );

    return Response.json(
      { 
        success: true,
        message: 'Galeri berhasil ditambahkan', 
        data: newRecord[0]
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating galeri:', error);
    return Response.json(
      { error: 'Failed to create galeri' },
      { status: 500 }
    );
  }
}
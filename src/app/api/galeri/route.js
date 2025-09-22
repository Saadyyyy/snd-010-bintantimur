import { query } from '../../../lib/db.js';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 12; // Default 12 untuk grid layout
    const category_id = searchParams.get('category_id');
    
    const offset = (page - 1) * limit;
    
    // Build WHERE clause untuk filter kategori
    let whereClause = 'WHERE g.deleted_at IS NULL';
    let queryParams = [];
    
    if (category_id && category_id !== 'semua') {
      whereClause += ' AND g.category_galery_id = ?';
      queryParams.push(parseInt(category_id));
    }

    console.log('Fetching galeri data for user with params:', { page, limit, category_id });

    // Get total count
    const countQuery = `
      SELECT COUNT(*) as total 
      FROM galeri g 
      ${whereClause}
    `;
    const countResult = await query(countQuery, queryParams);
    const total = countResult[0].total;
    
    // Get data dengan join ke category_galery
    const dataQuery = `
      SELECT 
        g.id,
        g.title,
        g.image,
        g.category_galery_id,
        g.created_at,
        c.category as category_name
      FROM galeri g
      LEFT JOIN category_galery c ON g.category_galery_id = c.id
      ${whereClause}
      ORDER BY g.created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `;
    
    console.log('Data query:', dataQuery, queryParams);
    const result = await query(dataQuery, queryParams);
    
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
    console.error('Error fetching galeri for user:', error);
    return Response.json(
      { error: 'Failed to fetch galeri data', details: error.message },
      { status: 500 }
    );
  }
}
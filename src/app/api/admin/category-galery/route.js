import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

// Response helper untuk konsistensi
const createResponse = (data = null, message = '', success = true, status = 200) => {
  const response = {
    success,
    timestamp: new Date().toISOString(),
    ...(message && { message }),
    ...(data && { data }),
  };

  if (!success) {
    response.error = message;
    delete response.message;
  }

  return NextResponse.json(response, { status });
};

// Validation helper
const validateCategoryName = (category) => {
  if (!category) {
    return 'Category name is required';
  }
  if (typeof category !== 'string') {
    return 'Category name must be a string';
  }
  if (category.trim().length < 2) {
    return 'Category name must be at least 2 characters long';
  }
  if (category.trim().length > 100) {
    return 'Category name must not exceed 100 characters';
  }
  return null;
};

// GET - Fetch all categories with enhanced filtering and metadata
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const limit = parseInt(searchParams.get('limit')) || 50;
    const offset = parseInt(searchParams.get('offset')) || 0;
    const sortBy = searchParams.get('sortBy') || 'created_at';
    const sortOrder = searchParams.get('sortOrder') || 'DESC';

    // Validate sort parameters
    const allowedSortFields = ['id', 'category', 'created_at', 'updated_at'];
    const allowedSortOrders = ['ASC', 'DESC'];
    
    if (!allowedSortFields.includes(sortBy)) {
      return createResponse(null, 'Invalid sort field', false, 400);
    }
    
    if (!allowedSortOrders.includes(sortOrder.toUpperCase())) {
      return createResponse(null, 'Invalid sort order', false, 400);
    }

    // Build query with search functionality
    let whereClause = 'WHERE deleted_at IS NULL';
    let queryParams = [];

    if (search) {
      whereClause += ' AND category LIKE ?';
      queryParams.push(`%${search}%`);
    }

    // Get total count for pagination
    const countQuery = `SELECT COUNT(*) as total FROM category_galery ${whereClause}`;
    const countResult = await query(countQuery, queryParams);
    const total = countResult[0].total;

    // Get categories with pagination - simplified query without subquery
    const categoriesQuery = `
      SELECT 
        id,
        category,
        created_at,
        updated_at
      FROM category_galery 
      ${whereClause} 
      ORDER BY ${sortBy} ${sortOrder.toUpperCase()} 
      LIMIT ? OFFSET ?
    `;
    
    queryParams.push(limit, offset);
    const categories = await query(categoriesQuery, queryParams);

    // Get gallery count for each category separately to avoid complex subquery
    for (let category of categories) {
      const galleryCountResult = await query(
        'SELECT COUNT(*) as count FROM galeri WHERE category_galery_id = ? AND deleted_at IS NULL',
        [category.id]
      );
      category.gallery_count = galleryCountResult[0].count;
    }

    // Format response with metadata
    const responseData = {
      categories,
      pagination: {
        total,
        limit,
        offset,
        hasNext: offset + limit < total,
        hasPrev: offset > 0,
        totalPages: Math.ceil(total / limit),
        currentPage: Math.floor(offset / limit) + 1
      },
      filters: {
        search,
        sortBy,
        sortOrder
      }
    };

    return createResponse(responseData, 'Categories retrieved successfully');
  } catch (error) {
    console.error('Error fetching categories:', error);
    return createResponse(null, 'Internal server error while fetching categories', false, 500);
  }
}

// POST - Create new category with enhanced validation
export async function POST(request) {
  try {
    const body = await request.json();
    const { category } = body;

    // Validate input
    const validationError = validateCategoryName(category);
    if (validationError) {
      return createResponse(null, validationError, false, 400);
    }

    const trimmedCategory = category.trim();

    // Check if category already exists (case-insensitive)
    const existingCategory = await query(
      'SELECT id FROM category_galery WHERE LOWER(category) = LOWER(?) AND deleted_at IS NULL',
      [trimmedCategory]
    );

    if (existingCategory.length > 0) {
      return createResponse(null, 'Category already exists', false, 409);
    }

    // Insert new category
    const result = await query(
      'INSERT INTO category_galery (category, created_at, updated_at) VALUES (?, NOW(), NOW())',
      [trimmedCategory]
    );

    // Get the created record with additional info
    const newRecord = await query(`
      SELECT 
        id,
        category,
        created_at,
        updated_at,
        0 as gallery_count
      FROM category_galery 
      WHERE id = ?
    `, [result.insertId]);

    return createResponse(
      newRecord[0], 
      'Category created successfully', 
      true, 
      201
    );
  } catch (error) {
    console.error('Error creating category:', error);
    
    // Handle specific database errors
    if (error.code === 'ER_DUP_ENTRY') {
      return createResponse(null, 'Category already exists', false, 409);
    }
    
    return createResponse(null, 'Internal server error while creating category', false, 500);
  }
}
import { NextResponse } from 'next/server';
import { query } from '../../../../lib/db.js';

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

// Validate ID parameter
const validateId = (id) => {
  const numId = parseInt(id);
  if (isNaN(numId) || numId <= 0) {
    return 'Invalid category ID';
  }
  return null;
};

// GET - Fetch specific category by ID with enhanced data
export async function GET(request, { params }) {
  try {
    const { id } = params;

    // Validate ID
    const idError = validateId(id);
    if (idError) {
      return createResponse(null, idError, false, 400);
    }

    const categories = await query(`
      SELECT 
        c.id,
        c.category,
        c.created_at,
        c.updated_at,
        COUNT(g.id) as gallery_count,
        COALESCE(
          JSON_ARRAYAGG(
            CASE 
              WHEN g.id IS NOT NULL 
              THEN JSON_OBJECT('id', g.id, 'title', g.title, 'image', g.image)
              ELSE NULL
            END
          ), 
          JSON_ARRAY()
        ) as gallery_items
      FROM category_galery c
      LEFT JOIN galeri g ON c.id = g.category_galery_id AND g.deleted_at IS NULL
      WHERE c.id = ? AND c.deleted_at IS NULL
      GROUP BY c.id, c.category, c.created_at, c.updated_at
    `, [id]);

    if (categories.length === 0) {
      return createResponse(null, 'Category not found', false, 404);
    }

    // Parse JSON data and clean up
    const category = categories[0];
    if (category.gallery_items && category.gallery_items[0] === null) {
      category.gallery_items = [];
    }

    return createResponse(category, 'Category retrieved successfully');
  } catch (error) {
    console.error('Error fetching category:', error);
    return createResponse(null, 'Internal server error while fetching category', false, 500);
  }
}

// PUT - Update category with enhanced validation and conflict detection
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    
    // Validate ID
    const idError = validateId(id);
    if (idError) {
      return createResponse(null, idError, false, 400);
    }

    const body = await request.json();
    const { category } = body;

    // Validate input
    const validationError = validateCategoryName(category);
    if (validationError) {
      return createResponse(null, validationError, false, 400);
    }

    const trimmedCategory = category.trim();

    // Check if category exists
    const existingCategory = await query(
      'SELECT id, category FROM category_galery WHERE id = ? AND deleted_at IS NULL',
      [id]
    );

    if (existingCategory.length === 0) {
      return createResponse(null, 'Category not found', false, 404);
    }

    // Check if the new name is the same as current (no change needed)
    if (existingCategory[0].category.toLowerCase() === trimmedCategory.toLowerCase()) {
      return createResponse(
        existingCategory[0], 
        'Category is already up to date'
      );
    }

    // Check if category name already exists (case-insensitive, excluding current record)
    const duplicateCategory = await query(
      'SELECT id FROM category_galery WHERE LOWER(category) = LOWER(?) AND id != ? AND deleted_at IS NULL',
      [trimmedCategory, id]
    );

    if (duplicateCategory.length > 0) {
      return createResponse(null, 'Category name already exists', false, 409);
    }

    // Update category with optimistic locking concept
    const updateResult = await query(
      'UPDATE category_galery SET category = ?, updated_at = NOW() WHERE id = ? AND deleted_at IS NULL',
      [trimmedCategory, id]
    );

    if (updateResult.affectedRows === 0) {
      return createResponse(null, 'Category not found or already deleted', false, 404);
    }

    // Get updated record with gallery count
    const updatedRecord = await query(`
      SELECT 
        c.id,
        c.category,
        c.created_at,
        c.updated_at,
        COUNT(g.id) as gallery_count
      FROM category_galery c
      LEFT JOIN galeri g ON c.id = g.category_galery_id AND g.deleted_at IS NULL
      WHERE c.id = ?
      GROUP BY c.id, c.category, c.created_at, c.updated_at
    `, [id]);

    return createResponse(
      updatedRecord[0],
      'Category updated successfully'
    );
  } catch (error) {
    console.error('Error updating category:', error);
    
    // Handle specific database errors
    if (error.code === 'ER_DUP_ENTRY') {
      return createResponse(null, 'Category name already exists', false, 409);
    }
    
    return createResponse(null, 'Internal server error while updating category', false, 500);
  }
}

// DELETE - Soft delete category with enhanced dependency checking
export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    // Validate ID
    const idError = validateId(id);
    if (idError) {
      return createResponse(null, idError, false, 400);
    }

    // Check if category exists and get detailed info
    const existingCategory = await query(`
      SELECT 
        c.id, 
        c.category,
        COUNT(g.id) as gallery_count
      FROM category_galery c
      LEFT JOIN galeri g ON c.id = g.category_galery_id AND g.deleted_at IS NULL
      WHERE c.id = ? AND c.deleted_at IS NULL
      GROUP BY c.id, c.category
    `, [id]);

    if (existingCategory.length === 0) {
      return createResponse(null, 'Category not found', false, 404);
    }

    const categoryInfo = existingCategory[0];

    // Check if category is being used by any gallery items
    if (categoryInfo.gallery_count > 0) {
      return createResponse(
        { 
          category: categoryInfo.category,
          gallery_count: categoryInfo.gallery_count 
        },
        `Cannot delete category "${categoryInfo.category}" as it is being used by ${categoryInfo.gallery_count} gallery item(s). Please reassign or delete the gallery items first.`,
        false,
        409
      );
    }

    // Perform soft delete with transaction-like behavior
    const deleteResult = await query(
      'UPDATE category_galery SET deleted_at = NOW() WHERE id = ? AND deleted_at IS NULL',
      [id]
    );

    if (deleteResult.affectedRows === 0) {
      return createResponse(null, 'Category not found or already deleted', false, 404);
    }

    return createResponse(
      { 
        id: parseInt(id),
        category: categoryInfo.category,
        deleted_at: new Date().toISOString()
      },
      'Category deleted successfully'
    );
  } catch (error) {
    console.error('Error deleting category:', error);
    return createResponse(null, 'Internal server error while deleting category', false, 500);
  }
}

// PATCH - Restore soft-deleted category (bonus feature)
export async function PATCH(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    const { action } = body;

    // Validate ID
    const idError = validateId(id);
    if (idError) {
      return createResponse(null, idError, false, 400);
    }

    if (action === 'restore') {
      // Check if category exists in deleted state
      const deletedCategory = await query(
        'SELECT id, category FROM category_galery WHERE id = ? AND deleted_at IS NOT NULL',
        [id]
      );

      if (deletedCategory.length === 0) {
        return createResponse(null, 'Deleted category not found', false, 404);
      }

      // Check for name conflicts before restoring
      const conflictCategory = await query(
        'SELECT id FROM category_galery WHERE LOWER(category) = LOWER(?) AND deleted_at IS NULL',
        [deletedCategory[0].category]
      );

      if (conflictCategory.length > 0) {
        return createResponse(
          null, 
          'Cannot restore: A category with this name already exists', 
          false, 
          409
        );
      }

      // Restore category
      await query(
        'UPDATE category_galery SET deleted_at = NULL, updated_at = NOW() WHERE id = ?',
        [id]
      );

      // Get restored record
      const restoredRecord = await query(
        'SELECT id, category, created_at, updated_at FROM category_galery WHERE id = ?',
        [id]
      );

      return createResponse(
        restoredRecord[0],
        'Category restored successfully'
      );
    }

    return createResponse(null, 'Invalid action. Only "restore" is supported.', false, 400);
  } catch (error) {
    console.error('Error in PATCH operation:', error);
    return createResponse(null, 'Internal server error while processing request', false, 500);
  }
}
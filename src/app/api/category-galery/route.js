import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

// GET - Fetch all categories or specific category by ID
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (id) {
      // Get specific category
      const categories = await query(
        'SELECT * FROM category_galery WHERE id = ? AND deleted_at IS NULL',
        [id]
      );
      
      if (categories.length === 0) {
        return NextResponse.json(
          { error: 'Category not found' },
          { status: 404 }
        );
      }
      
      return NextResponse.json({
        success: true,
        data: categories[0]
      });
    } else {
      // Get all categories (excluding soft deleted)
      const categories = await query(
        'SELECT * FROM category_galery WHERE deleted_at IS NULL ORDER BY created_at DESC'
      );
      
      return NextResponse.json({
        success: true,
        data: categories,
        count: categories.length
      });
    }
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}

// POST - Create new category
export async function POST(request) {
  try {
    const body = await request.json();
    const { category } = body;

    // Validation
    if (!category) {
      return NextResponse.json(
        { error: 'Category name is required' },
        { status: 400 }
      );
    }

    // Check if category already exists
    const existingCategory = await query(
      'SELECT * FROM category_galery WHERE category = ? AND deleted_at IS NULL',
      [category]
    );

    if (existingCategory.length > 0) {
      return NextResponse.json(
        { error: 'Category already exists' },
        { status: 409 }
      );
    }

    // Insert new category
    const result = await query(
      'INSERT INTO category_galery (category) VALUES (?)',
      [category]
    );

    // Get the created category
    const newCategory = await query(
      'SELECT * FROM category_galery WHERE id = ?',
      [result.insertId]
    );

    return NextResponse.json({
      success: true,
      message: 'Category created successfully',
      data: newCategory[0]
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating category:', error);
    return NextResponse.json(
      { error: 'Failed to create category' },
      { status: 500 }
    );
  }
}

// PUT - Update category
export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, category } = body;

    // Validation
    if (!id || !category) {
      return NextResponse.json(
        { error: 'ID and category name are required' },
        { status: 400 }
      );
    }

    // Check if category exists
    const existingCategory = await query(
      'SELECT * FROM category_galery WHERE id = ? AND deleted_at IS NULL',
      [id]
    );

    if (existingCategory.length === 0) {
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      );
    }

    // Check if new category name already exists (excluding current category)
    const duplicateCategory = await query(
      'SELECT * FROM category_galery WHERE category = ? AND id != ? AND deleted_at IS NULL',
      [category, id]
    );

    if (duplicateCategory.length > 0) {
      return NextResponse.json(
        { error: 'Category name already exists' },
        { status: 409 }
      );
    }

    // Update category
    await query(
      'UPDATE category_galery SET category = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [category, id]
    );

    // Get updated category
    const updatedCategory = await query(
      'SELECT * FROM category_galery WHERE id = ?',
      [id]
    );

    return NextResponse.json({
      success: true,
      message: 'Category updated successfully',
      data: updatedCategory[0]
    });

  } catch (error) {
    console.error('Error updating category:', error);
    return NextResponse.json(
      { error: 'Failed to update category' },
      { status: 500 }
    );
  }
}

// DELETE - Soft delete category
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Category ID is required' },
        { status: 400 }
      );
    }

    // Check if category exists
    const existingCategory = await query(
      'SELECT * FROM category_galery WHERE id = ? AND deleted_at IS NULL',
      [id]
    );

    if (existingCategory.length === 0) {
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      );
    }

    // Soft delete category
    await query(
      'UPDATE category_galery SET deleted_at = CURRENT_TIMESTAMP WHERE id = ?',
      [id]
    );

    return NextResponse.json({
      success: true,
      message: 'Category deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting category:', error);
    return NextResponse.json(
      { error: 'Failed to delete category' },
      { status: 500 }
    );
  }
}
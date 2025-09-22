import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

// Helper function untuk generate slug
function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim('-');
}

// GET - Ambil posts dengan filter dan pagination
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');
    const id = searchParams.get('id');
    const status = searchParams.get('status');
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 10;
    const offset = (page - 1) * limit;

    // Jika ada slug, return post spesifik berdasarkan slug
    if (slug) {
      const posts = await query(
        'SELECT * FROM posts WHERE slug = ?',
        [slug]
      );
    
      if (posts.length === 0) {
        return NextResponse.json({
          error: 'Post not found'
        }, { status: 404 });
      }

      const post = posts[0];
      return NextResponse.json({
        success: true,
        data: {
          ...post,
          tags: post.tags ? (typeof post.tags === 'string' ? JSON.parse(post.tags) : post.tags) : []
        }
      });
    }

    // Jika ada id, return post spesifik berdasarkan id
    if (id) {
      const posts = await query(
        'SELECT * FROM posts WHERE id = ?',
        [id]
      );
    
      if (posts.length === 0) {
        return NextResponse.json({
          error: 'Post not found'
        }, { status: 404 });
      }

      const post = posts[0];
      return NextResponse.json({
        success: true,
        data: {
          ...post,
          tags: post.tags ? (typeof post.tags === 'string' ? JSON.parse(post.tags) : post.tags) : []
        }
      });
    }

    // Get all posts
    let whereClause = '';
    let queryParams = [];
    
    // Add status filter if provided
    if (status) {
      whereClause = 'WHERE status = ?';
      queryParams.push(status);
    }
    
    const posts = await query(
      `SELECT * FROM posts ${whereClause} ORDER BY created_at DESC LIMIT ${limit} OFFSET ${offset}`,
      queryParams
    );

    // Get total count with same filter
    const totalResult = await query(
      `SELECT COUNT(*) as total FROM posts ${whereClause}`, 
      queryParams
    );
    const total = totalResult[0].total;

    // Format posts
    const formattedPosts = posts.map(post => ({
      ...post,
      tags: post.tags ? (typeof post.tags === 'string' ? JSON.parse(post.tags) : post.tags) : []
    }));

    return NextResponse.json({
      success: true,
      data: formattedPosts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('GET posts error:', error);
    return NextResponse.json({
      error: 'Failed to fetch posts',
      details: error.message
    }, { status: 500 });
  }
}

// POST - Buat post baru
export async function POST(request) {
  try {
    const body = await request.json();
    const { title, slug, content, excerpt, thumbnail, tags, status } = body;

    // Validasi required fields
    if (!title || !content) {
      return NextResponse.json({
        error: 'Title and content are required'
      }, { status: 400 });
    }

    // Generate slug jika tidak disediakan
    const finalSlug = slug || generateSlug(title);

    // Cek apakah slug sudah ada
    const existingPost = await query('SELECT id FROM posts WHERE slug = ?', [finalSlug]);
    if (existingPost.length > 0) {
      return NextResponse.json({
        error: 'Slug already exists',
        details: 'Please use a different slug or title'
      }, { status: 400 });
    }

    // Insert post baru
    const publishedAt = status === 'published' ? new Date() : null;
    const result = await query(
      'INSERT INTO posts (title, slug, content, excerpt, thumbnail, tags, status, published_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [title, finalSlug, content, excerpt || null, thumbnail || null, tags ? JSON.stringify(tags) : null, status || 'draft', publishedAt, new Date(), new Date()]
    );

    // Get post yang baru dibuat
    const newPost = await query(
      'SELECT * FROM posts WHERE id = ?',
      [result.insertId]
    );

    const post = newPost[0];
    return NextResponse.json({
      success: true,
      message: 'Post created successfully',
      data: {
        ...post,
        tags: post.tags ? (typeof post.tags === 'string' ? JSON.parse(post.tags) : post.tags) : []
      }
    }, { status: 201 });

  } catch (error) {
    console.error('POST posts error:', error);
    return NextResponse.json({
      error: 'Failed to create post',
      details: error.message
    }, { status: 500 });
  }
}

// PUT - Update post
export async function PUT(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({
        error: 'Post ID is required'
      }, { status: 400 });
    }

    const body = await request.json();
    const { title, slug, content, excerpt, thumbnail, tags, status } = body;

    // Cek apakah post exists
    const existingPost = await query('SELECT * FROM posts WHERE id = ?', [parseInt(id)]);
    if (existingPost.length === 0) {
      return NextResponse.json({
        error: 'Post not found'
      }, { status: 404 });
    }

    // Prepare update fields
    let updateFields = [];
    let updateValues = [];

    if (title !== undefined) {
      updateFields.push('title = ?');
      updateValues.push(title);
    }

    if (slug !== undefined) {
      // Cek apakah slug sudah digunakan oleh post lain
      const slugExists = await query('SELECT id FROM posts WHERE slug = ? AND id != ?', [slug, parseInt(id)]);
      if (slugExists.length > 0) {
        return NextResponse.json({
          error: 'Slug already exists',
          details: 'Please use a different slug'
        }, { status: 400 });
      }
      updateFields.push('slug = ?');
      updateValues.push(slug);
    } else if (title !== undefined) {
      // Auto-generate slug dari title baru
      const newSlug = generateSlug(title);
      const slugExists = await query('SELECT id FROM posts WHERE slug = ? AND id != ?', [newSlug, parseInt(id)]);
      if (slugExists.length === 0) {
        updateFields.push('slug = ?');
        updateValues.push(newSlug);
      }
    }

    if (content !== undefined) {
      updateFields.push('content = ?');
      updateValues.push(content);
    }

    if (excerpt !== undefined) {
      updateFields.push('excerpt = ?');
      updateValues.push(excerpt);
    }

    if (thumbnail !== undefined) {
      updateFields.push('thumbnail = ?');
      updateValues.push(thumbnail);
    }

    if (tags !== undefined) {
      updateFields.push('tags = ?');
      updateValues.push(tags ? JSON.stringify(tags) : null);
    }

    if (status !== undefined) {
      updateFields.push('status = ?');
      updateValues.push(status);
      
      // Update published_at jika status berubah ke published
      if (status === 'published' && existingPost[0].status !== 'published') {
        updateFields.push('published_at = ?');
        updateValues.push(new Date());
      } else if (status !== 'published') {
        updateFields.push('published_at = ?');
        updateValues.push(null);
      }
    }

    if (updateFields.length === 0) {
      return NextResponse.json({
        error: 'No fields to update'
      }, { status: 400 });
    }

    // Add updated_at
    updateFields.push('updated_at = ?');
    updateValues.push(new Date());

    // Update post
    updateValues.push(parseInt(id));
    await query(
      `UPDATE posts SET ${updateFields.join(', ')} WHERE id = ?`,
      updateValues
    );

    // Get updated post
    const updatedPost = await query(
      'SELECT * FROM posts WHERE id = ?',
      [parseInt(id)]
    );

    const post = updatedPost[0];
    return NextResponse.json({
      success: true,
      message: 'Post updated successfully',
      data: {
        ...post,
        tags: post.tags ? (typeof post.tags === 'string' ? JSON.parse(post.tags) : post.tags) : []
      }
    });

  } catch (error) {
    console.error('PUT posts error:', error);
    return NextResponse.json({
      error: 'Failed to update post',
      details: error.message
    }, { status: 500 });
  }
}

// DELETE - Hapus post
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({
        error: 'Post ID is required'
      }, { status: 400 });
    }

    // Cek apakah post exists
    const existingPost = await query('SELECT * FROM posts WHERE id = ?', [parseInt(id)]);
    if (existingPost.length === 0) {
      return NextResponse.json({
        error: 'Post not found'
      }, { status: 404 });
    }

    // Hapus post dari database
    await query('DELETE FROM posts WHERE id = ?', [parseInt(id)]);

    return NextResponse.json({
      success: true,
      message: 'Post deleted successfully',
      data: {
        id: parseInt(id),
        deleted_at: new Date()
      }
    });

  } catch (error) {
    console.error('DELETE posts error:', error);
    return NextResponse.json({
      error: 'Failed to delete post',
      details: error.message
    }, { status: 500 });
  }
}
import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import bcrypt from 'bcryptjs';

// GET - Fetch all users or specific user by ID
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userid = searchParams.get('userid');
    
    if (userid) {
      // Get specific user (exclude password from response)
      const users = await query(
        'SELECT userid, username, created_at FROM users WHERE userid = ?',
        [userid]
      );
      
      if (users.length === 0) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }
      
      return NextResponse.json({
        success: true,
        data: users[0]
      });
    } else {
      // Get all users (exclude password from response)
      const users = await query(
        'SELECT userid, username, created_at FROM users ORDER BY created_at DESC'
      );
      
      return NextResponse.json({
        success: true,
        data: users,
        count: users.length
      });
    }
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}

// POST - Create new user
export async function POST(request) {
  try {
    const body = await request.json();
    const { username, password } = body;
    
    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password are required' },
        { status: 400 }
      );
    }
    
    // Check if username already exists
    const existingUser = await query(
      'SELECT userid FROM users WHERE username = ?',
      [username]
    );
    
    if (existingUser.length > 0) {
      return NextResponse.json(
        { error: 'Username already exists' },
        { status: 409 }
      );
    }
    
    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    // Insert new user
    const result = await query(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      [username, hashedPassword]
    );
    
    // Get the created user (exclude password from response)
    const newUser = await query(
      'SELECT userid, username, created_at FROM users WHERE userid = ?',
      [result.insertId]
    );
    
    return NextResponse.json({
      success: true,
      message: 'User created successfully',
      data: newUser[0]
    }, { status: 201 });
    
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    );
  }
}

// PUT - Update user
export async function PUT(request) {
  try {
    const body = await request.json();
    const { userid, username, password } = body;
    
    if (!userid || !username) {
      return NextResponse.json(
        { error: 'User ID and username are required' },
        { status: 400 }
      );
    }
    
    // Check if user exists
    const existingUser = await query(
      'SELECT userid FROM users WHERE userid = ?',
      [userid]
    );
    
    if (existingUser.length === 0) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }
    
    // Check if new username already exists (excluding current user)
    const duplicateUser = await query(
      'SELECT userid FROM users WHERE username = ? AND userid != ?',
      [username, userid]
    );
    
    if (duplicateUser.length > 0) {
      return NextResponse.json(
        { error: 'Username already exists' },
        { status: 409 }
      );
    }
    
    // Prepare update query
    let updateQuery = 'UPDATE users SET username = ?';
    let updateParams = [username];
    
    // If password is provided, hash it and include in update
    if (password) {
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);
      updateQuery += ', password = ?';
      updateParams.push(hashedPassword);
    }
    
    updateQuery += ' WHERE userid = ?';
    updateParams.push(userid);
    
    // Update user
    await query(updateQuery, updateParams);
    
    // Get updated user (exclude password from response)
    const updatedUser = await query(
      'SELECT userid, username, created_at FROM users WHERE userid = ?',
      [userid]
    );
    
    return NextResponse.json({
      success: true,
      message: 'User updated successfully',
      data: updatedUser[0]
    });
    
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json(
      { error: 'Failed to update user' },
      { status: 500 }
    );
  }
}

// DELETE - Delete user
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userid = searchParams.get('userid');
    
    if (!userid) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }
    
    // Check if user exists
    const existingUser = await query(
      'SELECT userid, username FROM users WHERE userid = ?',
      [userid]
    );
    
    if (existingUser.length === 0) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }
    
    // Delete user
    await query('DELETE FROM users WHERE userid = ?', [userid]);
    
    return NextResponse.json({
      success: true,
      message: 'User deleted successfully',
      data: existingUser[0]
    });
    
  } catch (error) {
    console.error('Error deleting user:', error);
    return NextResponse.json(
      { error: 'Failed to delete user' },
      { status: 500 }
    );
  }
}
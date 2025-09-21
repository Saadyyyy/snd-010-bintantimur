import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

// GET - Fetch all guru or specific guru by ID
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (id) {
      // Get specific guru
      const gurus = await query(
        'SELECT * FROM guru WHERE id = ?',
        [id]
      );
      
      if (gurus.length === 0) {
        return NextResponse.json(
          { error: 'Guru not found' },
          { status: 404 }
        );
      }
      
      return NextResponse.json({
        success: true,
        data: gurus[0]
      });
    } else {
      // Get all guru
      const gurus = await query(
        'SELECT * FROM guru ORDER BY created_at DESC'
      );
      
      return NextResponse.json({
        success: true,
        data: gurus,
        count: gurus.length
      });
    }
  } catch (error) {
    console.error('Error fetching guru:', error);
    return NextResponse.json(
      { error: 'Failed to fetch guru' },
      { status: 500 }
    );
  }
}

// POST - Create new guru
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      nip,
      nama,
      gelar,
      jenis_kelamin,
      tanggal_lahir,
      alamat,
      no_hp,
      email,
      mata_pelajaran,
      foto,
      jabatan,
      role,
      tahun_masuk
    } = body;

    // Validate required fields
    if (!nama || !jenis_kelamin) {
      return NextResponse.json(
        { error: 'Nama dan jenis kelamin wajib diisi' },
        { status: 400 }
      );
    }

    // Validate jenis_kelamin
    if (!['L', 'P'].includes(jenis_kelamin)) {
      return NextResponse.json(
        { error: 'Jenis kelamin harus L atau P' },
        { status: 400 }
      );
    }

    // Check if NIP already exists (if provided)
    if (nip) {
      const existingNip = await query(
        'SELECT id FROM guru WHERE nip = ?',
        [nip]
      );
      
      if (existingNip.length > 0) {
        return NextResponse.json(
          { error: 'NIP sudah terdaftar' },
          { status: 400 }
        );
      }
    }

    // Check if email already exists (if provided)
    if (email) {
      const existingEmail = await query(
        'SELECT id FROM guru WHERE email = ?',
        [email]
      );
      
      if (existingEmail.length > 0) {
        return NextResponse.json(
          { error: 'Email sudah terdaftar' },
          { status: 400 }
        );
      }
    }

    // Insert new guru
    const result = await query(
      `INSERT INTO guru (
        nip, nama, gelar, jenis_kelamin, tanggal_lahir, 
        alamat, no_hp, email, mata_pelajaran, foto, 
        jabatan, role, tahun_masuk
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        nip || null,
        nama,
        gelar || null,
        jenis_kelamin,
        tanggal_lahir || null,
        alamat || null,
        no_hp || null,
        email || null,
        mata_pelajaran || null,
        foto || null,
        jabatan || null,
        role || 'guru',
        tahun_masuk || null
      ]
    );

    // Get the created guru
    const newGuru = await query(
      'SELECT * FROM guru WHERE id = ?',
      [result.insertId]
    );

    return NextResponse.json({
      success: true,
      message: 'Guru berhasil ditambahkan',
      data: newGuru[0]
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating guru:', error);
    return NextResponse.json(
      { error: 'Failed to create guru' },
      { status: 500 }
    );
  }
}

// PUT - Update guru
export async function PUT(request) {
  try {
    const body = await request.json();
    const {
      id,
      nip,
      nama,
      gelar,
      jenis_kelamin,
      tanggal_lahir,
      alamat,
      no_hp,
      email,
      mata_pelajaran,
      foto,
      jabatan,
      role,
      tahun_masuk
    } = body;

    // Validate required fields
    if (!id) {
      return NextResponse.json(
        { error: 'ID guru wajib diisi' },
        { status: 400 }
      );
    }

    if (!nama || !jenis_kelamin) {
      return NextResponse.json(
        { error: 'Nama dan jenis kelamin wajib diisi' },
        { status: 400 }
      );
    }

    // Validate jenis_kelamin
    if (!['L', 'P'].includes(jenis_kelamin)) {
      return NextResponse.json(
        { error: 'Jenis kelamin harus L atau P' },
        { status: 400 }
      );
    }

    // Check if guru exists
    const existingGuru = await query(
      'SELECT * FROM guru WHERE id = ?',
      [id]
    );

    if (existingGuru.length === 0) {
      return NextResponse.json(
        { error: 'Guru not found' },
        { status: 404 }
      );
    }

    // Check if NIP already exists for other guru (if provided)
    if (nip) {
      const existingNip = await query(
        'SELECT id FROM guru WHERE nip = ? AND id != ?',
        [nip, id]
      );
      
      if (existingNip.length > 0) {
        return NextResponse.json(
          { error: 'NIP sudah terdaftar untuk guru lain' },
          { status: 400 }
        );
      }
    }

    // Check if email already exists for other guru (if provided)
    if (email) {
      const existingEmail = await query(
        'SELECT id FROM guru WHERE email = ? AND id != ?',
        [email, id]
      );
      
      if (existingEmail.length > 0) {
        return NextResponse.json(
          { error: 'Email sudah terdaftar untuk guru lain' },
          { status: 400 }
        );
      }
    }

    // Update guru
    await query(
      `UPDATE guru SET 
        nip = ?, nama = ?, gelar = ?, jenis_kelamin = ?, 
        tanggal_lahir = ?, alamat = ?, no_hp = ?, email = ?, 
        mata_pelajaran = ?, foto = ?, jabatan = ?, role = ?, tahun_masuk = ?
      WHERE id = ?`,
      [
        nip || null,
        nama,
        gelar || null,
        jenis_kelamin,
        tanggal_lahir || null,
        alamat || null,
        no_hp || null,
        email || null,
        mata_pelajaran || null,
        foto || null,
        jabatan || null,
        role || 'guru',
        tahun_masuk || null,
        id
      ]
    );

    // Get updated guru
    const updatedGuru = await query(
      'SELECT * FROM guru WHERE id = ?',
      [id]
    );

    return NextResponse.json({
      success: true,
      message: 'Guru berhasil diperbarui',
      data: updatedGuru[0]
    });

  } catch (error) {
    console.error('Error updating guru:', error);
    return NextResponse.json(
      { error: 'Failed to update guru' },
      { status: 500 }
    );
  }
}

// DELETE - Delete guru
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'ID guru wajib diisi' },
        { status: 400 }
      );
    }

    // Check if guru exists
    const existingGuru = await query(
      'SELECT * FROM guru WHERE id = ?',
      [id]
    );

    if (existingGuru.length === 0) {
      return NextResponse.json(
        { error: 'Guru not found' },
        { status: 404 }
      );
    }

    // Delete guru
    await query('DELETE FROM guru WHERE id = ?', [id]);

    return NextResponse.json({
      success: true,
      message: 'Guru berhasil dihapus'
    });

  } catch (error) {
    console.error('Error deleting guru:', error);
    return NextResponse.json(
      { error: 'Failed to delete guru' },
      { status: 500 }
    );
  }
}
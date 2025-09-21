import { query } from '../../../../lib/db.js';

export async function GET() {
  try {
    const result = await query('SELECT * FROM guru WHERE deleted_at IS NULL ORDER BY created_at DESC');
    return Response.json({
      success: true,
      data: result,
      count: result.length
    });
  } catch (error) {
    console.error('Error fetching guru data:', error);
    return Response.json(
      { error: 'Failed to fetch guru data' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { nama, email, nip, mata_pelajaran, no_telepon } = await request.json();

    // Validate required fields
    if (!nama || !email || !nip) {
      return Response.json(
        { error: 'Nama, email, dan NIP wajib diisi' },
        { status: 400 }
      );
    }

    // Check if NIP already exists
    const existingGuru = await query('SELECT id FROM guru WHERE nip = ? AND deleted_at IS NULL', [nip]);
    if (existingGuru.length > 0) {
      return Response.json(
        { error: 'NIP sudah terdaftar' },
        { status: 400 }
      );
    }

    // Insert new guru
    const result = await query(
      'INSERT INTO guru (nama, email, nip, mata_pelajaran, no_telepon) VALUES (?, ?, ?, ?, ?)',
      [nama, email, nip, mata_pelajaran || null, no_telepon || null]
    );

    return Response.json(
      { message: 'Guru berhasil ditambahkan', id: result.insertId },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating guru:', error);
    return Response.json(
      { error: 'Failed to create guru' },
      { status: 500 }
    );
  }
}
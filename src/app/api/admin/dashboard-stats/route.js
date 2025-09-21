import { query } from '../../../../lib/db.js';

export async function GET() {
  try {
    // Get total guru count
    const guruResult = await query('SELECT COUNT(*) as count FROM guru WHERE deleted_at IS NULL');
    const totalGuru = guruResult[0]?.count || 0;

    // Get total users count (as siswa)
    const usersResult = await query('SELECT COUNT(*) as count FROM users WHERE deleted_at IS NULL');
    const totalSiswa = usersResult[0]?.count || 0;

    // Get total posts count
    const postsResult = await query('SELECT COUNT(*) as count FROM posts WHERE deleted_at IS NULL');
    const totalPosts = postsResult[0]?.count || 0;

    // Get total categories count
    const categoriesResult = await query('SELECT COUNT(*) as count FROM category_galery WHERE deleted_at IS NULL');
    const totalCategories = categoriesResult[0]?.count || 0;

    const stats = {
      totalGuru,
      totalSiswa,
      totalKelas: 6, // Static for now, can be made dynamic later
      totalMapel: 8, // Static for now, can be made dynamic later
      totalPosts,
      totalCategories
    };

    return Response.json(stats);
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return Response.json(
      { error: 'Failed to fetch dashboard stats' },
      { status: 500 }
    );
  }
}
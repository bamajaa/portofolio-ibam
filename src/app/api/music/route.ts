import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  try {
    const result = await query('SELECT * FROM "Music"');
    return NextResponse.json({ success: true, data: result.rows });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Gagal memuat musik' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (Array.isArray(body)) {
      await query('DELETE FROM "Music"');
      const savedItems = [];
      for (const item of body) {
        const { platform, title, artist, url, thumbnail } = item;
        const result = await query(
          `INSERT INTO "Music" (id, platform, title, artist, url, thumbnail) 
           VALUES (gen_random_uuid()::text, $1, $2, $3, $4, $5) RETURNING *`,
          [platform || 'spotify', title, artist, url, thumbnail]
        );
        savedItems.push(result.rows[0]);
      }
      return NextResponse.json({ success: true, data: savedItems });
    } else {
      const { platform, title, artist, url, thumbnail } = body;
      const result = await query(
        `INSERT INTO "Music" (id, platform, title, artist, url, thumbnail) 
         VALUES (gen_random_uuid()::text, $1, $2, $3, $4, $5) RETURNING *`,
        [platform || 'spotify', title, artist, url, thumbnail]
      );
      return NextResponse.json({ success: true, data: result.rows[0] });
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: 'Gagal menyimpan musik' }, { status: 500 });
  }
}
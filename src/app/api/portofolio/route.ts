import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

async function initTables() {
  await query(`CREATE TABLE IF NOT EXISTS "About" (birthplace TEXT, currentfocus TEXT, bio TEXT)`);
  await query(`CREATE TABLE IF NOT EXISTS "Skills" (id TEXT PRIMARY KEY, name TEXT, category TEXT, level INT)`);
  await query(`CREATE TABLE IF NOT EXISTS "Projects" (id TEXT PRIMARY KEY, title TEXT, description TEXT, technologies TEXT[], year TEXT, featured BOOLEAN, githuburl TEXT, liveurl TEXT, image TEXT)`);
  await query(`CREATE TABLE IF NOT EXISTS "Experience" (id TEXT PRIMARY KEY, title TEXT, description TEXT, year TEXT, type TEXT)`);
  await query(`CREATE TABLE IF NOT EXISTS "Contact" (email TEXT, github TEXT, instagram TEXT, linkedin TEXT)`);
  await query(`CREATE TABLE IF NOT EXISTS "Music" (id TEXT PRIMARY KEY, platform TEXT, title TEXT, artist TEXT, url TEXT, thumbnail TEXT)`);
}

// Tambahkan parameter request ke fungsi GET, meskipun tidak dipakai.
// Ini memaksa Next.js/Vercel untuk tidak meng-cache respons API ini.
export async function GET(request: Request) {
  try {
    // Membaca searchParams memaksa route menjadi dinamis
    const { searchParams } = new URL(request.url);
    const _t = searchParams.get('t'); // Dummy parameter pembunuh cache
    
    await initTables();
    const aboutRes = await query('SELECT * FROM "About" LIMIT 1');
    const skillsRes = await query('SELECT * FROM "Skills"');
    const projectsRes = await query('SELECT * FROM "Projects"');
    const experienceRes = await query('SELECT * FROM "Experience"');
    const contactRes = await query('SELECT * FROM "Contact" LIMIT 1');
    const musicRes = await query('SELECT * FROM "Music"');

    // Menambahkan header Cache-Control pada respons server
    return NextResponse.json({
      success: true,
      data: {
        about: aboutRes.rows[0] ? { birthPlace: aboutRes.rows[0].birthplace, currentFocus: aboutRes.rows[0].currentfocus, bio: aboutRes.rows[0].bio } : null,
        skills: skillsRes.rows,
        projects: projectsRes.rows.map(p => ({ ...p, githubUrl: p.githuburl, liveUrl: p.liveurl })),
        experiences: experienceRes.rows,
        contact: contactRes.rows[0] || null,
        music: musicRes.rows,
      }
    }, {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      }
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: 'Gagal memuat data' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await initTables();
    const body = await request.json();
    const { about, skills, projects, experiences, contact, music } = body;

    if (about) {
      await query('DELETE FROM "About"');
      await query(`INSERT INTO "About" (birthplace, currentfocus, bio) VALUES ($1, $2, $3)`, [
        about.birthPlace || '', 
        about.currentFocus || '', 
        about.bio || ''
      ]);
    }

    if (Array.isArray(skills)) {
      await query('DELETE FROM "Skills"');
      for (const s of skills) {
        await query(`INSERT INTO "Skills" (id, name, category, level) VALUES ($1, $2, $3, $4)`, [
          s.id || Math.random().toString(), 
          s.name || '', 
          s.category || 'Frontend', 
          Number(s.level) || 0
        ]);
      }
    }

    if (Array.isArray(projects)) {
      await query('DELETE FROM "Projects"');
      for (const p of projects) {
        await query(`INSERT INTO "Projects" (id, title, description, technologies, year, featured, githuburl, liveurl, image) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`, [
          p.id || Math.random().toString(), 
          p.title || '', 
          p.description || '', 
          Array.isArray(p.technologies) ? p.technologies : [], 
          p.year || '', 
          Boolean(p.featured), 
          p.githubUrl || '', 
          p.liveUrl || '', 
          p.image || ''
        ]);
      }
    }

    if (Array.isArray(experiences)) {
      await query('DELETE FROM "Experience"');
      for (const e of experiences) {
        await query(`INSERT INTO "Experience" (id, title, description, year, type) VALUES ($1, $2, $3, $4, $5)`, [
          e.id || Math.random().toString(), 
          e.title || '', 
          e.description || '', 
          e.year || '', 
          e.type || ''
        ]);
      }
    }

    if (contact) {
      await query('DELETE FROM "Contact"');
      await query(`INSERT INTO "Contact" (email, github, instagram, linkedin) VALUES ($1, $2, $3, $4)`, [
        contact.email || '', 
        contact.github || '', 
        contact.instagram || '', 
        contact.linkedin || ''
      ]);
    }

    if (Array.isArray(music)) {
      await query('DELETE FROM "Music"');
      for (const m of music) {
        await query(`INSERT INTO "Music" (id, platform, title, artist, url, thumbnail) VALUES ($1, $2, $3, $4, $5, $6)`, [
          m.id || Math.random().toString(), 
          m.platform || 'spotify', 
          m.title || '', 
          m.artist || '', 
          m.url || '', 
          m.thumbnail || ''
        ]);
      }
    }

    return NextResponse.json({ success: true, message: 'Berhasil disimpan ke database!' });
  } catch (error: unknown) {
    console.error("API POST Error:", error);
    const errorMessage = error instanceof Error ? error.message : 'Gagal menyimpan data';
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}
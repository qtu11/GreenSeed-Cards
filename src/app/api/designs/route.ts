import { NextResponse } from 'next/server';
import { getDB, saveDB } from '../../../../lib/db';
import { CardDesign } from '../../../types';

export async function GET() {
  try {
    const db = getDB();
    return NextResponse.json(db.designs || []);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const design: CardDesign = await request.json();
    if (!design.id) {
      design.id = "design-" + Math.random().toString(36).substr(2, 9);
    }
    design.createdAt = new Date().toISOString();

    const db = getDB();
    const idx = db.designs.findIndex(d => d.id === design.id);
    if (idx >= 0) {
      db.designs[idx] = design;
    } else {
      db.designs.push(design);
    }

    saveDB(db);
    return NextResponse.json({ success: true, design });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

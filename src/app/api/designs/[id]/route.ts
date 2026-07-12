import { NextResponse } from 'next/server';
import { getDB, saveDB } from '../../../../../lib/db';

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = getDB();
    db.designs = db.designs.filter(d => d.id !== id);
    saveDB(db);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

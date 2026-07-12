import { NextResponse } from 'next/server';
import { getDB, saveDB } from '../../../../../lib/db';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const updates = await request.json();
    
    const db = getDB();
    const idx = db.orders.findIndex(o => o.id === id);
    if (idx >= 0) {
      db.orders[idx] = { ...db.orders[idx], ...updates };
      saveDB(db);
      return NextResponse.json({ success: true, order: db.orders[idx] });
    } else {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

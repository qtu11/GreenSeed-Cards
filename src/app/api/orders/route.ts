import { NextResponse } from 'next/server';
import { getDB, saveDB } from '../../../../lib/db';
import { Order } from '../../../types';

export async function GET() {
  try {
    const db = getDB();
    return NextResponse.json(db.orders || []);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const order: Order = await request.json();
    order.id = "order-" + Math.random().toString(36).substr(2, 9);
    order.createdAt = new Date().toISOString();
    order.paymentStatus = order.paymentStatus || 'Paid'; // VN mock payment defaults to paid
    order.trackingStatus = 'Pending';
    
    const db = getDB();
    db.orders.push(order);
    saveDB(db);
    
    return NextResponse.json({ success: true, order });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

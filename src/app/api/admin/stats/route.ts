import { NextResponse } from 'next/server';
import { getDB } from '../../../../../lib/db';

export async function GET() {
  try {
    const db = getDB();
    const orders = db.orders || [];
    const designs = db.designs || [];
    
    const totalRevenue = orders
      .filter(o => o.paymentStatus === 'Paid')
      .reduce((sum, o) => sum + o.total, 0);

    return NextResponse.json({
      totalRevenue,
      ordersCount: orders.length,
      designsCount: designs.length,
      aiGenerations: db.stats?.aiGenerations || 0,
      ordersList: orders
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

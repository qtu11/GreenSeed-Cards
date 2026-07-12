import { NextResponse } from 'next/server';
import { getDB, saveDB } from '../../../../lib/db';
import { defaultTemplates } from '../../../defaultTemplates';
import { CardTemplate } from '../../../types';

export async function GET() {
  try {
    const db = getDB();
    return NextResponse.json({
      defaultTemplates,
      customTemplates: db.customTemplates || []
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const tpl: CardTemplate = await request.json();
    tpl.id = 'tpl-custom-' + Math.random().toString(36).substr(2, 9);
    
    const db = getDB();
    db.customTemplates = db.customTemplates || [];
    db.customTemplates.push(tpl);
    saveDB(db);
    
    return NextResponse.json({ success: true, template: tpl });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

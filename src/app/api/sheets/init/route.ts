import { NextResponse } from 'next/server';
import { initializeSheets } from '@/lib/google-sheets';

export async function POST() {
  try {
    const result = await initializeSheets();
    return NextResponse.json(result);
  } catch (error) {
    console.error('Initialize sheets API error:', error);
    return NextResponse.json({ error: 'Failed to initialize sheets' }, { status: 500 });
  }
}
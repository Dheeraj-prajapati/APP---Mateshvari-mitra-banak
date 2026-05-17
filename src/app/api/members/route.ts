import { NextResponse } from 'next/server';
import { getMembers, addMember } from '@/lib/google-sheets';

export async function GET() {
  try {
    const members = await getMembers();
    return NextResponse.json(members);
  } catch (error) {
    console.error('Members API error:', error);
    return NextResponse.json({ error: 'Failed to fetch members' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { name, phone, address } = await request.json();
    await addMember(name, phone, address);
    return NextResponse.json({ success: true, message: 'Member added successfully' });
  } catch (error) {
    console.error('Add member API error:', error);
    return NextResponse.json({ error: 'Failed to add member' }, { status: 500 });
  }
}
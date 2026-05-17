import { NextResponse } from 'next/server';
import { addMonthlyEntry, updateSummary } from '@/lib/google-sheets';

export async function POST(request: Request) {
  try {
    const { month, year, entries, loanReceiver, loanAmount, reserveAmount } = await request.json();

    // Save each member entry
    for (const entry of entries) {
      await addMonthlyEntry({
        month,
        year,
        memberName: entry.name,
        amount: entry.paid ? 1000 : 0,
        paid: entry.paid,
        loanReceiver: entry.name === loanReceiver ? loanReceiver : '',
        loanAmount: entry.name === loanReceiver ? parseFloat(loanAmount) : 0,
        reserveAmount: parseFloat(reserveAmount) || 0,
      });
    }

    // Update summary
    const totalCollected = entries.filter((e: any) => e.paid).length * 1000;
    await updateSummary(`${month} ${year} - Collection`, totalCollected);

    if (loanAmount) {
      await updateSummary(`${month} ${year} - Loan`, parseFloat(loanAmount));
    }

    if (reserveAmount) {
      await updateSummary(`${month} ${year} - Reserve`, parseFloat(reserveAmount));
    }

    return NextResponse.json({ success: true, message: 'Monthly entry saved successfully' });
  } catch (error) {
    console.error('Monthly entry API error:', error);
    return NextResponse.json({ error: 'Failed to save monthly entry' }, { status: 500 });
  }
}
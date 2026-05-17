import { NextResponse } from 'next/server';
import { getMembers, getMonthlyEntries, getLoanRecords, getInterestRecords, getSummary, getReserveAmount } from '@/lib/google-sheets';

export async function GET() {
  try {
    const [members, entries, loans, interests, summary, reserve] = await Promise.all([
      getMembers(),
      getMonthlyEntries(),
      getLoanRecords(),
      getInterestRecords(),
      getSummary(),
      getReserveAmount(),
    ]);

    const totalMembers = members.length;
    const totalCollection = entries.reduce((sum, e) => sum + (e.paid ? e.amount : 0), 0);
    const thisMonth = new Date().toLocaleString('hi-IN', { month: 'long', year: 'numeric' });
    const thisMonthEntries = entries.filter((e) => e.month === thisMonth);
    const thisMonthCollection = thisMonthEntries.reduce((sum, e) => sum + (e.paid ? e.amount : 0), 0);
    const totalInterest = interests.reduce((sum, i) => sum + i.totalInterest, 0);
    const pendingPayments = totalMembers - thisMonthEntries.filter((e) => e.paid).length;
    const activeLoans = loans.filter((l) => l.status === 'चालू').length;

    return NextResponse.json({
      totalMembers,
      totalCollection,
      thisMonthCollection,
      totalInterest,
      reserveAmount: reserve.amount,
      pendingPayments,
      activeLoans,
      recentActivity: [],
    });
  } catch (error) {
    console.error('Dashboard API error:', error);
    return NextResponse.json({ error: 'Failed to fetch dashboard data' }, { status: 500 });
  }
}
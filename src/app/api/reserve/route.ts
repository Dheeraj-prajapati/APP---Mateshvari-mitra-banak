import { NextResponse } from 'next/server'
import { getSpreadsheetData } from '@/lib/google-sheets'

export async function GET() {
  try {
    const reserveData = await getSpreadsheetData('Reserve Amount!A2:B2')
    const currentReserve = Number(reserveData[0]?.[1]) || 0

    const monthlyData = await getSpreadsheetData('Monthly Entries!A2:G1000')
    const history = monthlyData
      .filter(row => row[6] && Number(row[6]) > 0)
      .map(row => ({
        date: row[0] || '',
        amount: Number(row[6]) || 0,
        type: 'add' as const,
        note: `मासिक शेष - ${row[0]}`,
      }))
      .reverse()

    return NextResponse.json({ currentReserve, history })
  } catch (error) {
    console.error('Reserve API Error:', error)
    return NextResponse.json({ currentReserve: 0, history: [] }, { status: 500 })
  }
}

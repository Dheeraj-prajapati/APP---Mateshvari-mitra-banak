import { NextResponse } from 'next/server'
import { getSpreadsheetData } from '@/lib/google-sheets'

export async function GET() {
  try {
    const data = await getSpreadsheetData('Interest Records!A2:E1000')

    const records = data.map(row => ({
      month: row[0] || '',
      memberName: row[1] || '',
      amount: Number(row[2]) || 0,
      date: row[3] || '',
      status: row[4] || '',
    }))

    const total = records.reduce((sum, r) => sum + r.amount, 0)

    return NextResponse.json({ records, total })
  } catch (error) {
    console.error('Interest API Error:', error)
    return NextResponse.json({ records: [], total: 0 }, { status: 500 })
  }
}

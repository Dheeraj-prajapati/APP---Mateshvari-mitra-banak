'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, TrendingUp, Calendar, IndianRupee } from 'lucide-react'

interface InterestRecord {
  month: string
  memberName: string
  amount: number
  date: string
  status: string
}

export default function InterestPage() {
  const [records, setRecords] = useState<InterestRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [totalInterest, setTotalInterest] = useState(0)

  useEffect(() => {
    async function fetchInterest() {
      try {
        const response = await fetch('/api/interest')
        const data = await response.json()
        setRecords(data.records || [])
        setTotalInterest(data.total || 0)
      } catch (error) {
        console.error('Error:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchInterest()
  }, [])

  return (
    <main className="min-h-screen bg-bank-bg">
      <header className="bg-bank-primary text-white p-4 sticky top-0 z-50 shadow-lg">
        <div className="max-w-md mx-auto flex items-center gap-3">
          <Link href="/" className="p-2 -ml-2 rounded-lg active:bg-blue-700">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-lg font-bold hindi-text">ब्याज रिकॉर्ड</h1>
            <p className="text-xs text-blue-200">कुल ब्याज वितरण</p>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto p-4 space-y-4">
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-8 h-8" />
            <div>
              <p className="text-sm opacity-90 hindi-text">कुल ब्याज वितरित</p>
              <p className="text-3xl font-bold">₹{totalInterest.toLocaleString('hi-IN')}</p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin w-8 h-8 border-3 border-purple-500 border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-slate-500 hindi-text">लोड हो रहा है...</p>
          </div>
        ) : (
          <div className="space-y-3">
            {records.map((record, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-4 shadow-sm border border-slate-100"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span className="text-sm font-medium text-slate-700 hindi-text">{record.month}</span>
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full hindi-text">
                    {record.status}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 hindi-text">{record.memberName}</span>
                  <span className="font-bold text-purple-600 flex items-center gap-1">
                    <IndianRupee className="w-4 h-4" />
                    {record.amount}
                  </span>
                </div>
              </div>
            ))}

            {records.length === 0 && (
              <div className="text-center py-8 bg-white rounded-xl">
                <p className="text-slate-500 hindi-text">कोई ब्याज रिकॉर्ड नहीं मिला</p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  )
}

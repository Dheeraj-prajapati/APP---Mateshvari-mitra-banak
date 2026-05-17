'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, PiggyBank, History, IndianRupee } from 'lucide-react'

interface ReserveRecord {
  date: string
  amount: number
  type: 'add' | 'use'
  note: string
}

export default function ReservePage() {
  const [currentReserve, setCurrentReserve] = useState(0)
  const [history, setHistory] = useState<ReserveRecord[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchReserve() {
      try {
        const response = await fetch('/api/reserve')
        const data = await response.json()
        setCurrentReserve(data.currentReserve || 0)
        setHistory(data.history || [])
      } catch (error) {
        console.error('Error:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchReserve()
  }, [])

  return (
    <main className="min-h-screen bg-bank-bg">
      <header className="bg-bank-primary text-white p-4 sticky top-0 z-50 shadow-lg">
        <div className="max-w-md mx-auto flex items-center gap-3">
          <Link href="/" className="p-2 -ml-2 rounded-lg active:bg-blue-700">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-lg font-bold hindi-text">शेष राशि</h1>
            <p className="text-xs text-blue-200">आरक्षित कोष विवरण</p>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto p-4 space-y-4">
        <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-2">
            <PiggyBank className="w-8 h-8" />
            <div>
              <p className="text-sm opacity-90 hindi-text">वर्तमान शेष राशि</p>
              <p className="text-3xl font-bold">₹{currentReserve.toLocaleString('hi-IN')}</p>
            </div>
          </div>
          <p className="text-xs opacity-75 mt-2 hindi-text">
            यह राशि अगले महीने के संग्रह में जोड़ी जाएगी
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <h2 className="font-bold text-slate-800 hindi-text flex items-center gap-2">
              <History className="w-5 h-5 text-amber-500" />
              शेष राशि इतिहास
            </h2>
          </div>

          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin w-8 h-8 border-3 border-amber-500 border-t-transparent rounded-full mx-auto mb-4" />
              <p className="text-slate-500 hindi-text">लोड हो रहा है...</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-50">
              {history.map((record, index) => (
                <div key={index} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-800">{record.date}</p>
                    <p className="text-xs text-slate-500 hindi-text">{record.note}</p>
                  </div>
                  <div className={`flex items-center gap-1 font-bold ${
                    record.type === 'add' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <IndianRupee className="w-4 h-4" />
                    {record.type === 'add' ? '+' : '-'}{record.amount}
                  </div>
                </div>
              ))}

              {history.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-slate-500 hindi-text">कोई रिकॉर्ड नहीं मिला</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

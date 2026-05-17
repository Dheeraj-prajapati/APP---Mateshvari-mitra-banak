'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Calendar, CheckCircle, XCircle, Save, Loader2 } from 'lucide-react'
import { MEMBERS, TOTAL_MEMBERS, MONTHLY_INSTALLMENT } from '@/lib/constants'

interface PaymentEntry {
  memberName: string
  paid: boolean
  amount: number
}

export default function MonthlyEntryPage() {
  const currentMonth = new Date().toLocaleString('hi-IN', { month: 'long', year: 'numeric' })
  const [entries, setEntries] = useState<PaymentEntry[]>(
    MEMBERS.map(name => ({ memberName: name, paid: false, amount: MONTHLY_INSTALLMENT }))
  )
  const [loanReceiver, setLoanReceiver] = useState('')
  const [loanAmount, setLoanAmount] = useState('')
  const [interestAmount, setInterestAmount] = useState('')
  const [reserveAmount, setReserveAmount] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const togglePayment = (index: number) => {
    setEntries(prev => prev.map((entry, i) => 
      i === index ? { ...entry, paid: !entry.paid } : entry
    ))
  }

  const paidCount = entries.filter(e => e.paid).length
  const totalCollected = paidCount * MONTHLY_INSTALLMENT

  const handleSave = async () => {
    setSaving(true)
    try {
      const response = await fetch('/api/monthly-entry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          month: currentMonth,
          entries: entries.filter(e => e.paid),
          loanReceiver,
          loanAmount: Number(loanAmount) || 0,
          interestAmount: Number(interestAmount) || 0,
          reserveAmount: Number(reserveAmount) || 0,
          totalCollected,
        }),
      })

      if (response.ok) {
        setSaved(true)
        setTimeout(() => setSaved(false), 3000)
      }
    } catch (error) {
      console.error('Save error:', error)
      alert('सेव करने में त्रुटि हुई')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="min-h-screen bg-bank-bg">
      <header className="bg-bank-primary text-white p-4 sticky top-0 z-50 shadow-lg">
        <div className="max-w-md mx-auto flex items-center gap-3">
          <Link href="/" className="p-2 -ml-2 rounded-lg active:bg-blue-700">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-lg font-bold hindi-text">मासिक एंट्री</h1>
            <p className="text-xs text-blue-200">{currentMonth}</p>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto p-4 space-y-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">{paidCount}</p>
              <p className="text-xs text-blue-700 hindi-text">जमा किए</p>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">₹{totalCollected}</p>
              <p className="text-xs text-green-700 hindi-text">कुल संग्रह</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <h2 className="font-bold text-slate-800 hindi-text flex items-center gap-2">
              <Calendar className="w-5 h-5 text-bank-primary" />
              सदस्य भुगतान स्थिति
            </h2>
          </div>
          <div className="divide-y divide-slate-50 max-h-[400px] overflow-y-auto">
            {entries.map((entry, index) => (
              <button
                key={entry.memberName}
                onClick={() => togglePayment(index)}
                className={`w-full flex items-center justify-between p-4 active:bg-slate-50 transition-colors text-left ${
                  entry.paid ? 'bg-green-50/50' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm text-slate-400 w-6">{index + 1}</span>
                  <span className={`font-medium hindi-text ${entry.paid ? 'text-slate-800' : 'text-slate-600'}`}>
                    {entry.memberName}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-slate-600">₹{entry.amount}</span>
                  {entry.paid ? (
                    <CheckCircle className="w-6 h-6 text-green-500" />
                  ) : (
                    <XCircle className="w-6 h-6 text-slate-300" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 space-y-4">
          <h2 className="font-bold text-slate-800 hindi-text">लोन और ब्याज विवरण</h2>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1 hindi-text">
              लोन प्राप्तकर्ता
            </label>
            <select
              value={loanReceiver}
              onChange={(e) => setLoanReceiver(e.target.value)}
              className="w-full px-3 py-3 rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-bank-primary hindi-text"
            >
              <option value="">चुनें...</option>
              {MEMBERS.map(name => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1 hindi-text">
                लोन राशि (₹)
              </label>
              <input
                type="number"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                placeholder="100000"
                className="w-full px-3 py-3 rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-bank-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1 hindi-text">
                ब्याज राशि (₹)
              </label>
              <input
                type="number"
                value={interestAmount}
                onChange={(e) => setInterestAmount(e.target.value)}
                placeholder="1000"
                className="w-full px-3 py-3 rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-bank-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1 hindi-text">
              शेष राशि (₹)
            </label>
            <input
              type="number"
              value={reserveAmount}
              onChange={(e) => setReserveAmount(e.target.value)}
              placeholder="936"
              className="w-full px-3 py-3 rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-bank-primary"
            />
            <p className="text-xs text-slate-500 mt-1 hindi-text">
              अगले महीने में जोड़ने के लिए शेष राशि
            </p>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={saving || paidCount === 0}
          className={`w-full py-4 rounded-xl font-bold text-white text-lg shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 hindi-text ${
            saved 
              ? 'bg-green-500' 
              : 'bg-bank-primary active:bg-blue-700'
          } ${(saving || paidCount === 0) ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {saving ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              सेव हो रहा है...
            </>
          ) : saved ? (
            <>
              <CheckCircle className="w-5 h-5" />
              सेव हो गया!
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              डेटा सेव करें
            </>
          )}
        </button>

        {saved && (
          <p className="text-center text-green-600 text-sm hindi-text">
            ✅ Google Sheets में सफलतापूर्वक सेव हो गया
          </p>
        )}
      </div>
    </main>
  )
}

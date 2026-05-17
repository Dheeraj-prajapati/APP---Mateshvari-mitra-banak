'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, XCircle, Save, Loader2, IndianRupee, Calendar, User, AlertCircle } from 'lucide-react';

interface Member {
  id: number;
  name: string;
  paid: boolean;
}

export default function MonthlyEntryPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [month, setMonth] = useState('');
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [loanReceiver, setLoanReceiver] = useState('');
  const [loanAmount, setLoanAmount] = useState('');
  const [reserveAmount, setReserveAmount] = useState('');
  const [saving, setSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [totalCollected, setTotalCollected] = useState(0);

  const months = [
    'जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
    'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'
  ];

  useEffect(() => {
    const currentMonth = months[new Date().getMonth()];
    setMonth(currentMonth);

    // Load default members
    const defaultMembers = [
      'श्री कृष्ण गोपाल', 'श्री धीरज प्रजापति', 'श्री अजय प्रजापति', 'श्री मयंक प्रजापति',
      'श्री रामवीर सिंह', 'श्री वीरेन्द्र प्रताप सिंह', 'श्री लक्ष्मण सिंह', 'श्री हेमेंद्र (सनी)',
      'श्री कप्तान सिंह', 'श्री गजेन्द्र सिंह', 'श्री विक्रम सिंह', 'श्री विनोद सिंह',
      'श्री वीर सिंह', 'श्री सतीश सिंह', 'श्री देबी सिंह', 'श्री हेमेंद्र सिंह',
      'श्री फतेह सिंह', 'श्री भंवर सिंह', 'श्री भवानी सिंह', 'श्री सुशील सिंह',
      'श्री राजेंद्र सिंह', 'श्री सम्पत शर्मा', 'श्री देवेश शर्मा', 'श्री बंसी लाल',
      'श्री नरेश प्रजापति', 'श्री पप्पू प्रजापति', 'श्री सोहन प्रजापति', 'श्री प्रेम माली',
      'श्री शानू माली', 'श्री कालू तेली', 'श्री दिनेश तेली', 'श्री कमल यादव',
      'श्री भेरुजी गुर्जर'
    ];

    setMembers(defaultMembers.map((name, idx) => ({ id: idx + 1, name, paid: true })));
  }, []);

  useEffect(() => {
    const paidCount = members.filter((m) => m.paid).length;
    setTotalCollected(paidCount * 1000);
  }, [members]);

  function togglePayment(id: number) {
    setMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, paid: !m.paid } : m))
    );
  }

  function markAll(paid: boolean) {
    setMembers((prev) => prev.map((m) => ({ ...m, paid })));
  }

  async function handleSave() {
    setSaving(true);

    try {
      // In production: await fetch('/api/monthly-entry', { method: 'POST', body: JSON.stringify(data) })

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error('Error saving:', error);
      alert('सेव करने में त्रुटि हुई!');
    } finally {
      setSaving(false);
    }
  }

  const paidCount = members.filter((m) => m.paid).length;
  const unpaidCount = members.length - paidCount;
  const interestAmount = loanAmount ? (parseFloat(loanAmount) * 0.01).toFixed(2) : '0';

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-primary text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/" className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors">
                <ArrowLeft className="w-6 h-6" />
              </Link>
              <div>
                <h1 className="text-xl font-bold">मासिक एंट्री</h1>
                <p className="text-blue-200 text-sm">{month} {year}</p>
              </div>
            </div>
            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-white text-primary px-4 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-50 transition-colors disabled:opacity-50"
            >
              {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
              {saving ? 'सेव हो रहा है...' : 'सेव करें'}
            </button>
          </div>
        </div>
      </header>

      {/* Success Message */}
      {showSuccess && (
        <div className="fixed top-20 left-4 right-4 bg-green-100 border border-green-300 text-green-800 px-4 py-3 rounded-xl shadow-lg z-50 flex items-center gap-2 animate-in slide-in-from-top">
          <CheckCircle className="w-5 h-5" />
          <span className="font-medium">डेटा सफलतापूर्वक सेव हो गया!</span>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 py-4 space-y-4">
        {/* Month & Year Selection */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">माह</label>
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {months.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">वर्ष</label>
              <input
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-green-50 rounded-xl p-3 text-center border border-green-200">
            <p className="text-2xl font-bold text-green-700">{paidCount}</p>
            <p className="text-xs text-green-600">भुगतान किया</p>
          </div>
          <div className="bg-red-50 rounded-xl p-3 text-center border border-red-200">
            <p className="text-2xl font-bold text-red-700">{unpaidCount}</p>
            <p className="text-xs text-red-600">बकाया</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-3 text-center border border-blue-200">
            <p className="text-2xl font-bold text-blue-700">₹{totalCollected.toLocaleString('hi-IN')}</p>
            <p className="text-xs text-blue-600">कुल जमा</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => markAll(true)}
            className="flex-1 bg-green-100 text-green-700 py-2 rounded-lg font-medium text-sm hover:bg-green-200 transition-colors"
          >
            सभी भुगतान किया
          </button>
          <button
            onClick={() => markAll(false)}
            className="flex-1 bg-red-100 text-red-700 py-2 rounded-lg font-medium text-sm hover:bg-red-200 transition-colors"
          >
            सभी बकाया
          </button>
        </div>

        {/* Members Payment List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
            <h2 className="font-semibold text-gray-800">सदस्य भुगतान स्थिति</h2>
          </div>
          <div className="divide-y divide-gray-100 max-h-[400px] overflow-y-auto">
            {members.map((member) => (
              <div
                key={member.id}
                onClick={() => togglePayment(member.id)}
                className={`px-4 py-3 flex items-center justify-between cursor-pointer active:bg-gray-50 transition-colors ${
                  member.paid ? 'bg-green-50/50' : 'bg-red-50/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                    member.paid ? 'bg-green-500' : 'bg-red-400'
                  }`}>
                    {member.paid ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{member.name}</p>
                    <p className="text-sm text-gray-500">
                      {member.paid ? '₹1000 जमा' : '₹1000 बकाया'}
                    </p>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  member.paid ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {member.paid ? 'भुगतान किया' : 'बकाया'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Loan Details */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 space-y-4">
          <h2 className="font-semibold text-gray-800 flex items-center gap-2">
            <IndianRupee className="w-5 h-5 text-primary" />
            लोन विवरण
          </h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">लोन प्राप्तकर्ता</label>
            <select
              value={loanReceiver}
              onChange={(e) => setLoanReceiver(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">-- चुनें --</option>
              {members.map((m) => (
                <option key={m.id} value={m.name}>{m.name}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">लोन राशि (₹)</label>
              <input
                type="number"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                placeholder="100000"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">मासिक ब्याज (1%)</label>
              <input
                type="text"
                value={`₹${interestAmount}`}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
              />
            </div>
          </div>
        </div>

        {/* Reserve Amount */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <h2 className="font-semibold text-gray-800 flex items-center gap-2 mb-3">
            <AlertCircle className="w-5 h-5 text-yellow-600" />
            शेष राशि
          </h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">शेष राशि (₹)</label>
            <input
              type="number"
              value={reserveAmount}
              onChange={(e) => setReserveAmount(e.target.value)}
              placeholder="उदाहरण: 936"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <p className="text-sm text-gray-500 mt-1">
              यह राशि अगले महीने में जोड़ी जाएगी
            </p>
          </div>
        </div>

        {/* Final Calculation Summary */}
        <div className="bg-primary text-white rounded-xl p-4">
          <h2 className="font-semibold mb-3">मासिक सारांश</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>कुल जमा राशि:</span>
              <span className="font-semibold">₹{totalCollected.toLocaleString('hi-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span>लोन राशि:</span>
              <span className="font-semibold">₹{loanAmount ? parseFloat(loanAmount).toLocaleString('hi-IN') : '0'}</span>
            </div>
            <div className="flex justify-between">
              <span>मासिक ब्याज (1%):</span>
              <span className="font-semibold">₹{parseFloat(interestAmount).toLocaleString('hi-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span>शेष राशि:</span>
              <span className="font-semibold">₹{reserveAmount ? parseFloat(reserveAmount).toLocaleString('hi-IN') : '0'}</span>
            </div>
            <div className="border-t border-white/30 pt-2 flex justify-between text-base font-bold">
              <span>कुल योग:</span>
              <span>₹{(totalCollected + (parseFloat(loanAmount) || 0) + parseFloat(interestAmount) + (parseFloat(reserveAmount) || 0)).toLocaleString('hi-IN')}</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Users,
  Wallet,
  Calendar,
  TrendingUp,
  PiggyBank,
  AlertCircle,
  ChevronRight,
  IndianRupee,
  Receipt,
  FileText,
  Search,
  Plus,
  Loader2,
} from 'lucide-react';

interface DashboardData {
  totalMembers: number;
  totalCollection: number;
  thisMonthCollection: number;
  totalInterest: number;
  reserveAmount: number;
  pendingPayments: number;
  activeLoans: number;
  recentActivity: any[];
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentMonth, setCurrentMonth] = useState('');

  useEffect(() => {
    const months = ['जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
    const now = new Date();
    setCurrentMonth(`${months[now.getMonth()]} ${now.getFullYear()}`);

    // Simulate data fetch - in production this would call the API
    fetchDashboardData();
  }, []);

  async function fetchDashboardData() {
    try {
      // In production: const response = await fetch('/api/dashboard');
      // const result = await response.json();

      // Mock data for demonstration
      setTimeout(() => {
        setData({
          totalMembers: 33,
          totalCollection: 330000,
          thisMonthCollection: 33000,
          totalInterest: 12500,
          reserveAmount: 936,
          pendingPayments: 0,
          activeLoans: 3,
          recentActivity: [
            { type: 'payment', member: 'श्री कृष्ण गोपाल', amount: 1000, date: '15 मई 2026' },
            { type: 'loan', member: 'श्री धीरज प्रजापति', amount: 100000, date: '15 मई 2026' },
            { type: 'interest', amount: 1000, date: '15 मई 2026' },
          ],
        });
        setLoading(false);
      }, 800);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto mb-4" />
          <p className="text-gray-600 text-lg">लोड हो रहा है...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-primary text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold">मातेश्वरी मित्र बैंक</h1>
              <p className="text-blue-200 text-sm">कृष्ण गोपाल प्रजापति</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-blue-200">{currentMonth}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Quick Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard
            icon={<Users className="w-6 h-6" />}
            label="कुल सदस्य"
            value={data?.totalMembers || 0}
            color="bg-blue-100 text-blue-700"
          />
          <StatCard
            icon={<Wallet className="w-6 h-6" />}
            label="कुल जमा राशि"
            value={`₹${(data?.totalCollection || 0).toLocaleString('hi-IN')}`}
            color="bg-green-100 text-green-700"
          />
          <StatCard
            icon={<TrendingUp className="w-6 h-6" />}
            label="कुल ब्याज"
            value={`₹${(data?.totalInterest || 0).toLocaleString('hi-IN')}`}
            color="bg-yellow-100 text-yellow-700"
          />
          <StatCard
            icon={<PiggyBank className="w-6 h-6" />}
            label="शेष राशि"
            value={`₹${(data?.reserveAmount || 0).toLocaleString('hi-IN')}`}
            color="bg-purple-100 text-purple-700"
          />
        </div>

        {/* This Month Summary */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              इस महीने का सारांश
            </h2>
          </div>
          <div className="p-4 grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-primary">₹{(data?.thisMonthCollection || 0).toLocaleString('hi-IN')}</p>
              <p className="text-sm text-gray-600 mt-1">इस महीने की राशि</p>
            </div>
            <div className="text-center p-3 bg-orange-50 rounded-lg">
              <p className="text-2xl font-bold text-orange-600">{data?.pendingPayments || 0}</p>
              <p className="text-sm text-gray-600 mt-1">बकाया भुगतान</p>
            </div>
            <div className="text-center p-3 bg-red-50 rounded-lg">
              <p className="text-2xl font-bold text-red-600">{data?.activeLoans || 0}</p>
              <p className="text-sm text-gray-600 mt-1">सक्रिय लोन</p>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">₹{(data?.reserveAmount || 0).toLocaleString('hi-IN')}</p>
              <p className="text-sm text-gray-600 mt-1">शेष राशि</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Link href="/monthly-entry" className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center gap-3 hover:shadow-md transition-shadow active:scale-95">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shrink-0">
              <Plus className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold text-gray-800">मासिक एंट्री</p>
              <p className="text-sm text-gray-500">नया महीना जोड़ें</p>
            </div>
          </Link>

          <Link href="/members" className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center gap-3 hover:shadow-md transition-shadow active:scale-95">
            <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white shrink-0">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold text-gray-800">सदस्य खोजें</p>
              <p className="text-sm text-gray-500">सभी सदस्य देखें</p>
            </div>
          </Link>

          <Link href="/reports" className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center gap-3 hover:shadow-md transition-shadow active:scale-95">
            <div className="w-12 h-12 bg-yellow-600 rounded-full flex items-center justify-center text-white shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold text-gray-800">रिपोर्ट्स</p>
              <p className="text-sm text-gray-500">PDF रिपोर्ट</p>
            </div>
          </Link>

          <button 
            onClick={() => alert('लोन सुविधा जल्द आ रही है!')}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center gap-3 hover:shadow-md transition-shadow active:scale-95 text-left"
          >
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white shrink-0">
              <IndianRupee className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold text-gray-800">लोन विवरण</p>
              <p className="text-sm text-gray-500">लोन इतिहास</p>
            </div>
          </button>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <Receipt className="w-5 h-5 text-primary" />
              हाल की गतिविधि
            </h2>
            <span className="text-sm text-gray-500">आज</span>
          </div>
          <div className="divide-y divide-gray-100">
            {data?.recentActivity.map((activity, index) => (
              <div key={index} className="px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    activity.type === 'payment' ? 'bg-green-100 text-green-600' :
                    activity.type === 'loan' ? 'bg-blue-100 text-blue-600' :
                    'bg-yellow-100 text-yellow-600'
                  }`}>
                    {activity.type === 'payment' ? <Wallet className="w-5 h-5" /> :
                     activity.type === 'loan' ? <IndianRupee className="w-5 h-5" /> :
                     <TrendingUp className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">
                      {activity.type === 'payment' ? 'भुगतान प्राप्त' :
                       activity.type === 'loan' ? 'लोन दिया गया' :
                       'ब्याज वितरित'}
                    </p>
                    <p className="text-sm text-gray-500">{activity.member || 'सभी सदस्य'}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-800">₹{activity.amount.toLocaleString('hi-IN')}</p>
                  <p className="text-xs text-gray-400">{activity.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Table Preview */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
            <h2 className="font-semibold text-gray-800">मासिक सारणी - {currentMonth}</h2>
            <Link href="/monthly-entry" className="text-primary text-sm font-medium flex items-center gap-1">
              पूर्ण देखें <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-2 text-left font-medium text-gray-600">क्र. स.</th>
                  <th className="px-3 py-2 text-left font-medium text-gray-600">नाम</th>
                  <th className="px-3 py-2 text-right font-medium text-gray-600">मासिक किस्त</th>
                  <th className="px-3 py-2 text-right font-medium text-gray-600">लोन</th>
                  <th className="px-3 py-2 text-right font-medium text-gray-600">ब्याज</th>
                  <th className="px-3 py-2 text-right font-medium text-gray-600">कुल योग</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { name: 'श्री कृष्ण गोपाल', kist: 1000, loan: 0, interest: 30, total: 1030 },
                  { name: 'श्री धीरज प्रजापति', kist: 1000, loan: 100000, interest: 1000, total: 102000 },
                  { name: 'श्री अजय प्रजापति', kist: 1000, loan: 0, interest: 30, total: 1030 },
                  { name: 'श्री मयंक प्रजापति', kist: 1000, loan: 0, interest: 30, total: 1030 },
                  { name: 'श्री रामवीर सिंह', kist: 1000, loan: 0, interest: 30, total: 1030 },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-3 py-2 text-gray-600">{idx + 1}</td>
                    <td className="px-3 py-2 font-medium text-gray-800">{row.name}</td>
                    <td className="px-3 py-2 text-right text-green-600 font-medium">₹{row.kist}</td>
                    <td className="px-3 py-2 text-right text-blue-600">{row.loan > 0 ? `₹${row.loan.toLocaleString('hi-IN')}` : '-'}</td>
                    <td className="px-3 py-2 text-right text-yellow-600">₹{row.interest}</td>
                    <td className="px-3 py-2 text-right font-semibold text-gray-800">₹{row.total.toLocaleString('hi-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 no-print">
        <div className="max-w-7xl mx-auto flex justify-around">
          <Link href="/" className="flex flex-col items-center py-2 px-4 text-primary">
            <Wallet className="w-6 h-6" />
            <span className="text-xs mt-1 font-medium">डैशबोर्ड</span>
          </Link>
          <Link href="/members" className="flex flex-col items-center py-2 px-4 text-gray-500 hover:text-primary">
            <Users className="w-6 h-6" />
            <span className="text-xs mt-1 font-medium">सदस्य</span>
          </Link>
          <Link href="/monthly-entry" className="flex flex-col items-center py-2 px-4 text-gray-500 hover:text-primary">
            <Plus className="w-6 h-6" />
            <span className="text-xs mt-1 font-medium">एंट्री</span>
          </Link>
          <Link href="/reports" className="flex flex-col items-center py-2 px-4 text-gray-500 hover:text-primary">
            <FileText className="w-6 h-6" />
            <span className="text-xs mt-1 font-medium">रिपोर्ट</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}

function StatCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string | number; color: string }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-3">
      <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center mb-2`}>
        {icon}
      </div>
      <p className="text-xl font-bold text-gray-800">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </div>
  );
}
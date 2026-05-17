'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Search, Users, Phone, MapPin, CheckCircle, XCircle, Loader2, IndianRupee, TrendingUp } from 'lucide-react';

interface Member {
  id: number;
  name: string;
  phone: string;
  address: string;
  status: string;
  totalDeposit: number;
  loanHistory: any[];
  interestHistory: any[];
  monthlyPayments: { month: string; paid: boolean }[];
}

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [filteredMembers, setFilteredMembers] = useState<Member[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  useEffect(() => {
    fetchMembers();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredMembers(members);
    } else {
      const filtered = members.filter((m) =>
        m.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredMembers(filtered);
    }
  }, [searchQuery, members]);

  async function fetchMembers() {
    try {
      // In production: const response = await fetch('/api/members');
      // const data = await response.json();

      // Mock data with full 33 members
      const defaultMembers = [
        { id: 1, name: 'श्री कृष्ण गोपाल', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 2, name: 'श्री धीरज प्रजापति', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [{ amount: 100000, date: '15 मई 2026', status: 'चालू' }], interestHistory: [], monthlyPayments: [] },
        { id: 3, name: 'श्री अजय प्रजापति', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 4, name: 'श्री मयंक प्रजापति', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 5, name: 'श्री रामवीर सिंह', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 6, name: 'श्री वीरेन्द्र प्रताप सिंह', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 7, name: 'श्री लक्ष्मण सिंह', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 8, name: 'श्री हेमेंद्र (सनी)', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 9, name: 'श्री कप्तान सिंह', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 10, name: 'श्री गजेन्द्र सिंह', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 11, name: 'श्री विक्रम सिंह', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 12, name: 'श्री विनोद सिंह', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 13, name: 'श्री वीर सिंह', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 14, name: 'श्री सतीश सिंह', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 15, name: 'श्री देबी सिंह', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 16, name: 'श्री हेमेंद्र सिंह', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 17, name: 'श्री फतेह सिंह', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 18, name: 'श्री भंवर सिंह', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 19, name: 'श्री भवानी सिंह', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 20, name: 'श्री सुशील सिंह', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 21, name: 'श्री राजेंद्र सिंह', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 22, name: 'श्री सम्पत शर्मा', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 23, name: 'श्री देवेश शर्मा', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 24, name: 'श्री बंसी लाल', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 25, name: 'श्री नरेश प्रजापति', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 26, name: 'श्री पप्पू प्रजापति', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 27, name: 'श्री सोहन प्रजापति', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 28, name: 'श्री प्रेम माली', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 29, name: 'श्री शानू माली', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 30, name: 'श्री कालू तेली', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 31, name: 'श्री दिनेश तेली', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 32, name: 'श्री कमल यादव', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
        { id: 33, name: 'श्री भेरुजी गुर्जर', phone: '', address: '', status: 'सक्रिय', totalDeposit: 5000, loanHistory: [], interestHistory: [], monthlyPayments: [] },
      ];

      setTimeout(() => {
        setMembers(defaultMembers);
        setFilteredMembers(defaultMembers);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error fetching members:', error);
      setLoading(false);
    }
  }

  if (selectedMember) {
    return <MemberDetail member={selectedMember} onBack={() => setSelectedMember(null)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-primary text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors">
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <div>
              <h1 className="text-xl font-bold">सदस्य सूची</h1>
              <p className="text-blue-200 text-sm">कुल {members.length} सदस्य</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-4 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="सदस्य का नाम खोजें..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-sm"
          />
        </div>

        {/* Members List */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="space-y-2">
            {filteredMembers.map((member) => (
              <button
                key={member.id}
                onClick={() => setSelectedMember(member)}
                className="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center gap-3 hover:shadow-md transition-all active:scale-[0.98] text-left"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-lg shrink-0">
                  {member.name.charAt(member.name.length - 1)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 truncate">{member.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <IndianRupee className="w-3 h-3" />
                      जमा: ₹{member.totalDeposit.toLocaleString('hi-IN')}
                    </span>
                    {member.loanHistory.length > 0 && (
                      <span className="text-xs text-red-500 bg-red-50 px-2 py-0.5 rounded-full">
                        लोन चालू
                      </span>
                    )}
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 shrink-0" />
              </button>
            ))}
          </div>
        )}

        {filteredMembers.length === 0 && !loading && (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">कोई सदस्य नहीं मिला</p>
          </div>
        )}
      </main>
    </div>
  );
}

function MemberDetail({ member, onBack }: { member: Member; onBack: () => void }) {
  const months = ['जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई'];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-primary text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-xl font-bold">{member.name}</h1>
              <p className="text-blue-200 text-sm">सदस्य विवरण</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-4 space-y-4">
        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-3">
            {member.name.charAt(member.name.length - 1)}
          </div>
          <h2 className="text-xl font-bold text-gray-800">{member.name}</h2>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
              member.status === 'सक्रिय' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {member.status === 'सक्रिय' ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
              {member.status}
            </span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
            <IndianRupee className="w-6 h-6 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-800">₹{member.totalDeposit.toLocaleString('hi-IN')}</p>
            <p className="text-sm text-gray-500">कुल जमा राशि</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
            <TrendingUp className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-800">₹150</p>
            <p className="text-sm text-gray-500">कुल ब्याज प्राप्त</p>
          </div>
        </div>

        {/* Loan History */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
            <h3 className="font-semibold text-gray-800">लोन इतिहास</h3>
          </div>
          <div className="p-4">
            {member.loanHistory.length > 0 ? (
              <div className="space-y-2">
                {member.loanHistory.map((loan, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-800">₹{loan.amount.toLocaleString('hi-IN')}</p>
                      <p className="text-sm text-gray-500">{loan.date}</p>
                    </div>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                      {loan.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">कोई लोन रिकॉर्ड नहीं</p>
            )}
          </div>
        </div>

        {/* Monthly Payment History */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
            <h3 className="font-semibold text-gray-800">मासिक भुगतान इतिहास</h3>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-5 gap-2">
              {months.map((month, idx) => (
                <div key={idx} className="text-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-1 ${
                    idx < 4 ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                  }`}>
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <p className="text-xs text-gray-600">{month}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Info */}
        {member.phone && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-800 mb-3">संपर्क जानकारी</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-gray-600">
                <Phone className="w-5 h-5" />
                <span>{member.phone}</span>
              </div>
              {member.address && (
                <div className="flex items-center gap-3 text-gray-600">
                  <MapPin className="w-5 h-5" />
                  <span>{member.address}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function ChevronRight({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
}
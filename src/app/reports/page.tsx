'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, FileText, Download, Printer, Calendar, IndianRupee, Users, TrendingUp, Loader2 } from 'lucide-react';

export default function ReportsPage() {
  const [generating, setGenerating] = useState<string | null>(null);

  async function generateReport(type: string) {
    setGenerating(type);

    try {
      // Simulate report generation
      await new Promise((resolve) => setTimeout(resolve, 2000));

      if (type === 'monthly') {
        generateMonthlyPDF();
      } else if (type === 'summary') {
        generateSummaryPDF();
      } else if (type === 'members') {
        generateMembersPDF();
      }

      alert('रिपोर्ट सफलतापूर्वक डाउनलोड हो गई!');
    } catch (error) {
      console.error('Error generating report:', error);
      alert('रिपोर्ट बनाने में त्रुटि हुई!');
    } finally {
      setGenerating(null);
    }
  }

  function generateMonthlyPDF() {
    // In production, use jsPDF to generate actual PDF
    const content = `
मातेश्वरी मित्र बैंक - मासिक रिपोर्ट
=====================================
माह: मई 2026
वर्ष: 2026

सदस्य भुगतान विवरण:
-------------------
क्र. स. | नाम | मासिक किस्त | लोन | ब्याज | कुल योग
1 | श्री कृष्ण गोपाल | ₹1,000 | - | ₹30 | ₹1,030
2 | श्री धीरज प्रजापति | ₹1,000 | ₹1,00,000 | ₹1,000 | ₹1,02,000
3 | श्री अजय प्रजापति | ₹1,000 | - | ₹30 | ₹1,030
... (सभी 33 सदस्य)

सारांश:
-------
कुल जमा राशि: ₹33,000
लोन राशि: ₹1,00,000
मासिक ब्याज (1%): ₹1,000
शेष राशि: ₹936

प्रबंधक: कृष्ण गोपाल प्रजापति
    `;

    downloadTextFile(content, 'monthly-report-may-2026.txt');
  }

  function generateSummaryPDF() {
    const content = `
मातेश्वरी मित्र बैंक - संक्षिप्त रिपोर्ट
=========================================

कुल सदस्य: 33
कुल जमा राशि: ₹3,30,000
कुल ब्याज अर्जित: ₹12,500
शेष राशि: ₹936
सक्रिय लोन: 3

मासिक सारांश:
--------------
प्रत्येक सदस्य मासिक किस्त: ₹1,000
कुल मासिक संग्रह: ₹33,000
लोन ब्याज दर: 1% प्रति माह
प्रति सदस्य ब्याज वितरण: ₹30

प्रबंधक: कृष्ण गोपाल प्रजापति
    `;

    downloadTextFile(content, 'summary-report.txt');
  }

  function generateMembersPDF() {
    const content = `
मातेश्वरी मित्र बैंक - सदस्य सूची
===================================

क्र. स. | नाम | स्थिति | कुल जमा
1 | श्री कृष्ण गोपाल | सक्रिय | ₹5,000
2 | श्री धीरज प्रजापति | सक्रिय | ₹5,000
3 | श्री अजय प्रजापति | सक्रिय | ₹5,000
4 | श्री मयंक प्रजापति | सक्रिय | ₹5,000
5 | श्री रामवीर सिंह | सक्रिय | ₹5,000
6 | श्री वीरेन्द्र प्रताप सिंह | सक्रिय | ₹5,000
7 | श्री लक्ष्मण सिंह | सक्रिय | ₹5,000
8 | श्री हेमेंद्र (सनी) | सक्रिय | ₹5,000
9 | श्री कप्तान सिंह | सक्रिय | ₹5,000
10 | श्री गजेन्द्र सिंह | सक्रिय | ₹5,000
... (सभी 33 सदस्य)

कुल सदस्य: 33
सभी सदस्य सक्रिय
    `;

    downloadTextFile(content, 'members-list.txt');
  }

  function downloadTextFile(content: string, filename: string) {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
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
              <h1 className="text-xl font-bold">रिपोर्ट्स</h1>
              <p className="text-blue-200 text-sm">PDF और प्रिंट रिपोर्ट</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-4 space-y-4">
        {/* Report Cards */}
        <div className="space-y-3">
          <ReportCard
            icon={<Calendar className="w-6 h-6" />}
            title="मासिक रिपोर्ट"
            description="वर्तमान माह की पूर्ण रिपोर्ट"
            color="bg-blue-100 text-blue-700"
            onClick={() => generateReport('monthly')}
            generating={generating === 'monthly'}
          />

          <ReportCard
            icon={<TrendingUp className="w-6 h-6" />}
            title="संक्षिप्त रिपोर्ट"
            description="बैंक का संपूर्ण सारांश"
            color="bg-green-100 text-green-700"
            onClick={() => generateReport('summary')}
            generating={generating === 'summary'}
          />

          <ReportCard
            icon={<Users className="w-6 h-6" />}
            title="सदस्य सूची"
            description="सभी सदस्यों की सूची"
            color="bg-purple-100 text-purple-700"
            onClick={() => generateReport('members')}
            generating={generating === 'members'}
          />
        </div>

        {/* Print Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <h2 className="font-semibold text-gray-800 flex items-center gap-2 mb-4">
            <Printer className="w-5 h-5 text-primary" />
            प्रिंट विकल्प
          </h2>

          <div className="space-y-2">
            <button
              onClick={() => window.print()}
              className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <span className="font-medium text-gray-700">वर्तमान पेज प्रिंट करें</span>
              <Printer className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Data Export */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <h2 className="font-semibold text-gray-800 flex items-center gap-2 mb-4">
            <Download className="w-5 h-5 text-primary" />
            डेटा एक्सपोर्ट
          </h2>

          <div className="space-y-2">
            <button
              onClick={() => alert('Excel एक्सपोर्ट जल्द आ रहा है!')}
              className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <span className="font-medium text-gray-700">Excel में एक्सपोर्ट करें</span>
              <Download className="w-5 h-5 text-gray-400" />
            </button>

            <button
              onClick={() => alert('CSV एक्सपोर्ट जल्द आ रहा है!')}
              className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <span className="font-medium text-gray-700">CSV में एक्सपोर्ट करें</span>
              <Download className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Backup Info */}
        <div className="bg-yellow-50 rounded-xl border border-yellow-200 p-4">
          <div className="flex items-start gap-3">
            <FileText className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-medium text-yellow-800">बैकअप जानकारी</h3>
              <p className="text-sm text-yellow-700 mt-1">
                सभी डेटा Google Sheets में स्वचालित रूप से सेव होता है। 
                आप कभी भी Google Sheets से अपना डेटा एक्सपोर्ट कर सकते हैं।
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function ReportCard({ icon, title, description, color, onClick, generating }: {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  onClick: () => void;
  generating: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={generating}
      className="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center gap-4 hover:shadow-md transition-all active:scale-[0.98] text-left disabled:opacity-70"
    >
      <div className={`w-14 h-14 rounded-xl ${color} flex items-center justify-center shrink-0`}>
        {generating ? <Loader2 className="w-6 h-6 animate-spin" /> : icon}
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-gray-800">{title}</h3>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <Download className={`w-5 h-5 text-gray-400 shrink-0 ${generating ? 'animate-bounce' : ''}`} />
    </button>
  );
}
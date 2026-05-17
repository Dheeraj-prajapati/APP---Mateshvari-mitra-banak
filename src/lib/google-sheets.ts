'use server';

import { google } from 'googleapis';

const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];

function getAuth() {
  const clientEmail = process.env.GOOGLE_SHEETS_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\n/g, '
');

  if (!clientEmail || !privateKey) {
    throw new Error('Google Sheets credentials not configured');
  }

  return new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: SCOPES,
  });
}

function getSheets() {
  const auth = getAuth();
  return google.sheets({ version: 'v4', auth });
}

function getSpreadsheetId() {
  const id = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
  if (!id) throw new Error('GOOGLE_SHEETS_SPREADSHEET_ID not set');
  return id;
}

// ==================== MEMBERS ====================
export async function getMembers() {
  const sheets = getSheets();
  const spreadsheetId = getSpreadsheetId();

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: 'Members!A2:D',
  });

  const rows = response.data.values || [];
  return rows.map((row, index) => ({
    id: index + 1,
    name: row[0] || '',
    phone: row[1] || '',
    address: row[2] || '',
    status: row[3] || 'सक्रिय',
  }));
}

export async function addMember(name: string, phone: string = '', address: string = '') {
  const sheets = getSheets();
  const spreadsheetId = getSpreadsheetId();

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: 'Members!A:D',
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[name, phone, address, 'सक्रिय']],
    },
  });
}

// ==================== MONTHLY ENTRIES ====================
export async function getMonthlyEntries() {
  const sheets = getSheets();
  const spreadsheetId = getSpreadsheetId();

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: 'Monthly Entries!A2:H',
  });

  const rows = response.data.values || [];
  return rows.map((row) => ({
    month: row[0] || '',
    year: row[1] || '',
    memberName: row[2] || '',
    amount: parseFloat(row[3]) || 0,
    paid: row[4] === 'हाँ',
    loanReceiver: row[5] || '',
    loanAmount: parseFloat(row[6]) || 0,
    reserveAmount: parseFloat(row[7]) || 0,
  }));
}

export async function addMonthlyEntry(data: {
  month: string;
  year: string;
  memberName: string;
  amount: number;
  paid: boolean;
  loanReceiver: string;
  loanAmount: number;
  reserveAmount: number;
}) {
  const sheets = getSheets();
  const spreadsheetId = getSpreadsheetId();

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: 'Monthly Entries!A:H',
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[
        data.month,
        data.year,
        data.memberName,
        data.amount,
        data.paid ? 'हाँ' : 'नहीं',
        data.loanReceiver,
        data.loanAmount,
        data.reserveAmount,
      ]],
    },
  });
}

// ==================== LOAN RECORDS ====================
export async function getLoanRecords() {
  const sheets = getSheets();
  const spreadsheetId = getSpreadsheetId();

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: 'Loan Records!A2:F',
  });

  const rows = response.data.values || [];
  return rows.map((row) => ({
    date: row[0] || '',
    memberName: row[1] || '',
    amount: parseFloat(row[2]) || 0,
    interestRate: parseFloat(row[3]) || 1,
    totalPayable: parseFloat(row[4]) || 0,
    status: row[5] || 'चालू',
  }));
}

export async function addLoanRecord(data: {
  date: string;
  memberName: string;
  amount: number;
  interestRate: number;
  totalPayable: number;
  status: string;
}) {
  const sheets = getSheets();
  const spreadsheetId = getSpreadsheetId();

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: 'Loan Records!A:F',
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[
        data.date,
        data.memberName,
        data.amount,
        data.interestRate,
        data.totalPayable,
        data.status,
      ]],
    },
  });
}

// ==================== INTEREST RECORDS ====================
export async function getInterestRecords() {
  const sheets = getSheets();
  const spreadsheetId = getSpreadsheetId();

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: 'Interest Records!A2:E',
  });

  const rows = response.data.values || [];
  return rows.map((row) => ({
    month: row[0] || '',
    year: row[1] || '',
    totalInterest: parseFloat(row[2]) || 0,
    perMemberInterest: parseFloat(row[3]) || 0,
    distributed: row[4] === 'हाँ',
  }));
}

export async function addInterestRecord(data: {
  month: string;
  year: string;
  totalInterest: number;
  perMemberInterest: number;
  distributed: boolean;
}) {
  const sheets = getSheets();
  const spreadsheetId = getSpreadsheetId();

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: 'Interest Records!A:E',
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[
        data.month,
        data.year,
        data.totalInterest,
        data.perMemberInterest,
        data.distributed ? 'हाँ' : 'नहीं',
      ]],
    },
  });
}

// ==================== SUMMARY ====================
export async function getSummary() {
  const sheets = getSheets();
  const spreadsheetId = getSpreadsheetId();

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: 'Summary!A2:B',
  });

  const rows = response.data.values || [];
  const summary: Record<string, string | number> = {};
  rows.forEach((row) => {
    if (row[0]) {
      const val = row[1];
      summary[row[0]] = isNaN(parseFloat(val)) ? val : parseFloat(val);
    }
  });
  return summary;
}

export async function updateSummary(key: string, value: string | number) {
  const sheets = getSheets();
  const spreadsheetId = getSpreadsheetId();

  // Get current data to find the row
  const current = await getSummary();
  const entries = Object.entries(current);
  const existingIndex = entries.findIndex(([k]) => k === key);

  if (existingIndex >= 0) {
    // Update existing
    const rowNumber = existingIndex + 2;
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `Summary!A${rowNumber}:B${rowNumber}`,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[key, value]],
      },
    });
  } else {
    // Append new
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'Summary!A:B',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[key, value]],
      },
    });
  }
}

// ==================== RESERVE AMOUNT ====================
export async function getReserveAmount() {
  const sheets = getSheets();
  const spreadsheetId = getSpreadsheetId();

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: 'Reserve Amount!A2:B',
  });

  const rows = response.data.values || [];
  if (rows.length > 0) {
    return {
      month: rows[0][0] || '',
      amount: parseFloat(rows[0][1]) || 0,
    };
  }
  return { month: '', amount: 0 };
}

export async function updateReserveAmount(month: string, amount: number) {
  const sheets = getSheets();
  const spreadsheetId = getSpreadsheetId();

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: 'Reserve Amount!A2:B2',
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[month, amount]],
    },
  });
}

// ==================== INITIALIZE SHEETS ====================
export async function initializeSheets() {
  const sheets = getSheets();
  const spreadsheetId = getSpreadsheetId();

  // Check if sheets exist, if not create them with headers
  const spreadsheet = await sheets.spreadsheets.get({ spreadsheetId });
  const existingSheets = spreadsheet.data.sheets?.map((s) => s.properties?.title) || [];

  const requiredSheets = [
    { name: 'Members', headers: ['नाम', 'फोन', 'पता', 'स्थिति'] },
    { name: 'Monthly Entries', headers: ['माह', 'वर्ष', 'सदस्य का नाम', 'राशि', 'भुगतान', 'लोन प्राप्तकर्ता', 'लोन राशि', 'शेष राशि'] },
    { name: 'Loan Records', headers: ['तारीख', 'सदस्य का नाम', 'लोन राशि', 'ब्याज दर (%)', 'कुल देय', 'स्थिति'] },
    { name: 'Interest Records', headers: ['माह', 'वर्ष', 'कुल ब्याज', 'प्रति सदस्य ब्याज', 'वितरित'] },
    { name: 'Summary', headers: ['विवरण', 'मान'] },
    { name: 'Reserve Amount', headers: ['माह', 'शेष राशि'] },
  ];

  for (const sheet of requiredSheets) {
    if (!existingSheets.includes(sheet.name)) {
      // Add new sheet
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId,
        requestBody: {
          requests: [
            {
              addSheet: {
                properties: {
                  title: sheet.name,
                },
              },
            },
          ],
        },
      });

      // Add headers
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `${sheet.name}!A1:${String.fromCharCode(64 + sheet.headers.length)}1`,
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [sheet.headers],
        },
      });
    }
  }

  // Add default members if Members sheet is empty
  const membersResponse = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: 'Members!A2:A',
  });

  if (!membersResponse.data.values || membersResponse.data.values.length === 0) {
    const defaultMembers = [
      'श्री कृष्ण गोपाल',
      'श्री धीरज प्रजापति',
      'श्री अजय प्रजापति',
      'श्री मयंक प्रजापति',
      'श्री रामवीर सिंह',
      'श्री वीरेन्द्र प्रताप सिंह',
      'श्री लक्ष्मण सिंह',
      'श्री हेमेंद्र (सनी)',
      'श्री कप्तान सिंह',
      'श्री गजेन्द्र सिंह',
      'श्री विक्रम सिंह',
      'श्री विनोद सिंह',
      'श्री वीर सिंह',
      'श्री सतीश सिंह',
      'श्री देबी सिंह',
      'श्री हेमेंद्र सिंह',
      'श्री फतेह सिंह',
      'श्री भंवर सिंह',
      'श्री भवानी सिंह',
      'श्री सुशील सिंह',
      'श्री राजेंद्र सिंह',
      'श्री सम्पत शर्मा',
      'श्री देवेश शर्मा',
      'श्री बंसी लाल',
      'श्री नरेश प्रजापति',
      'श्री पप्पू प्रजापति',
      'श्री सोहन प्रजापति',
      'श्री प्रेम माली',
      'श्री शानू माली',
      'श्री कालू तेली',
      'श्री दिनेश तेली',
      'श्री कमल यादव',
      'श्री भेरुजी गुर्जर',
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'Members!A:D',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: defaultMembers.map((name) => [name, '', '', 'सक्रिय']),
      },
    });
  }

  return { success: true, message: 'Sheets initialized successfully' };
}
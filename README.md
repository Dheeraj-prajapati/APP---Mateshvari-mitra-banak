# मातेश्वरी मित्र बैंक

स्थानीय समिति / चिट-फंड प्रबंधन प्रणाली

## विशेषताएं

- 33 सदस्यों का प्रबंधन
- मासिक ₹1000 किस्त ट्रैकिंग
- लोन और ब्याज प्रबंधन
- Google Sheets बैकएंड
- मोबाइल-फ्रेंडली UI
- PWA सपोर्ट

## तकनीकी स्टैक

- Next.js 15
- Tailwind CSS
- Google Sheets API
- Vercel होस्टिंग

## सेटअप निर्देश

### 1. Google Sheets API सेटअप

1. [Google Cloud Console](https://console.cloud.google.com/) पर जाएं
2. नया प्रोजेक्ट बनाएं
3. Google Sheets API और Google Drive API सक्षम करें
4. Service Account बनाएं
5. JSON key डाउनलोड करें

### 2. Google Spreadsheet तैयार करें

1. नया Google Spreadsheet बनाएं
2. Service Account email को Editor के रूप में शेयर करें
3. Spreadsheet ID कॉपी करें (URL से)

### 3. Environment Variables

```env
GOOGLE_SHEETS_SPREADSHEET_ID=your-spreadsheet-id
GOOGLE_SHEETS_CLIENT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_SHEETS_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

### 4. Vercel पर डिप्लॉय

```bash
npm install
npm run build
```

## फोल्डर संरचना

```
src/
├── app/
│   ├── api/
│   │   ├── dashboard/
│   │   ├── members/
│   │   ├── monthly-entry/
│   │   └── sheets/init/
│   ├── dashboard/
│   ├── members/
│   ├── monthly-entry/
│   ├── reports/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
├── lib/
│   └── google-sheets.ts
└── ...
```

## सदस्य सूची

33 सदस्य पहले से डिफॉल्ट रूप से जोड़े गए हैं।

## लाइसेंस

MIT
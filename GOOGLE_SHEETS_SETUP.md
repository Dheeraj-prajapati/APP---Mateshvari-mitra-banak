# Google Sheets Setup Guide - मातेश्वरी मित्र बैंक

## Step 1: Create Google Cloud Project
1. Go to https://console.cloud.google.com/
2. Create a new project
3. Enable Google Sheets API from API Library

## Step 2: Create Service Account
1. Go to IAM & Admin > Service Accounts
2. Click Create Service Account
3. Name: mateshwari-bank-service
4. Role: Editor
5. Click Done

## Step 3: Generate JSON Key
1. Click on the service account
2. Go to Keys tab
3. Click Add Key > Create New Key
4. Select JSON and download

## Step 4: Create Google Spreadsheet
1. Go to https://sheets.google.com
2. Create a new spreadsheet named: मातेश्वरी मित्र बैंक - डेटाबेस
3. Copy the Spreadsheet ID from URL (between /d/ and /edit)

## Step 5: Share Spreadsheet
1. Click Share button
2. Add service account email (from JSON key: client_email)
3. Give Editor access

## Step 6: Create Sheet Tabs
Create these exact sheet names:

### 1. Members
| क्र. स. | नाम | फोन | पता | स्थिति |
|---------|-----|-----|-----|--------|
| 1 | श्री कृष्ण गोपाल | | | सक्रिय |

### 2. Monthly Entries
| माह | सदस्य का नाम | राशि | स्थिति | तिथि | कुल योग | शेष राशि |
|------|-------------|------|--------|------|---------|----------|

### 3. Loan Records
| तिथि | माह | प्राप्तकर्ता | लोन राशि | ब्याज राशि | स्थिति |
|------|------|-------------|----------|----------|--------|

### 4. Interest Records
| माह | सदस्य का नाम | ब्याज राशि | तिथि | स्थिति |
|------|-------------|----------|------|--------|

### 5. Summary
| विवरण | राशि |
|--------|-------|
| Total Members | 33 |
| Total Collection | 0 |
| Total Interest | 0 |
| Active Loans | 0 |
| Total Loans Given | 0 |
| Pending Payments | 0 |
| Monthly Installment | 1000 |
| Current Month | |

### 6. Reserve Amount
| विवरण | राशि |
|--------|-------|
| Total Reserve | 0 |

## Step 7: Environment Variables
Create .env.local file:

GOOGLE_SHEETS_CLIENT_EMAIL=your-service-account@project-id.iam.gserviceaccount.com
GOOGLE_SHEETS_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEETS_SPREADSHEET_ID=your-spreadsheet-id

## Important Notes
- Keep the JSON key file secure - never commit to git
- The private key in .env must have \n preserved (use quotes)
- For Vercel deployment, add these as Environment Variables in project settings
- The service account email must have Editor access to the sheet

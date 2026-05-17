# Vercel Deployment Guide

## Prerequisites
- GitHub account
- Vercel account (free)
- Completed Google Sheets setup

## Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/mateshwari-mitra-bank.git
git push -u origin main
```

## Step 2: Deploy on Vercel
1. Go to https://vercel.com
2. Click Add New Project
3. Import from GitHub
4. Select your repository

## Step 3: Environment Variables
In Vercel project settings, add these Environment Variables:

| Name | Value |
|------|-------|
| GOOGLE_SHEETS_CLIENT_EMAIL | your-service-account@... |
| GOOGLE_SHEETS_PRIVATE_KEY | -----BEGIN PRIVATE KEY-----... |
| GOOGLE_SHEETS_SPREADSHEET_ID | your-spreadsheet-id |

Important: For the private key, you must:
1. Replace all actual newlines with \n in the value
2. Or use Vercel CLI: vercel env add GOOGLE_SHEETS_PRIVATE_KEY

## Step 4: Build Settings
Vercel should auto-detect Next.js. Ensure:
- Framework Preset: Next.js
- Build Command: next build
- Output Directory: .next

## Step 5: Deploy
Click Deploy and wait for build to complete.

## Troubleshooting

### "Invalid Grant" Error
- Check service account email has Editor access to sheet
- Verify Google Sheets API is enabled in Cloud Console

### "Private Key" Error
- Ensure private key is properly formatted with newlines
- In Vercel, try adding via CLI instead of UI

### CORS Issues
- No CORS issues expected as we use Server Actions/API routes
- Ensure no browser extensions blocking requests

## Updating After Deployment
```bash
git add .
git commit -m "Update"
git push origin main
```
Vercel will auto-deploy on push.

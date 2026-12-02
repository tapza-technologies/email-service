# Email Service

A simple API that sends emails when someone submits the Tapza "Request Demo" form. It sends a thank-you email to the user and a notification to your admin.

**Deploy on Vercel** and use the API URL in your frontend.

---

## What This Does

- **POST /api/request-demo** – Receives form data, sends two emails:
  1. **Thank-you email** – To the user who submitted the form
  2. **Admin email** – To your team with the form details

---

## Prerequisites

- Node.js 18 or higher
- Gmail account with [App Password](https://support.google.com/accounts/answer/185833) enabled

---

## Quick Start

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd email-service
npm install
```

### 2. Add Environment Variables

Create a `.env` file in the project root:

```
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-16-char-app-password
ADMIN_EMAIL=admin@yourdomain.com
LOGO_URL=https://your-logo-url.png
ALLOWED_ORIGINS=http://localhost:5000,https://yoursite.com
```

| Variable | Required | Description |
|----------|----------|-------------|
| `GMAIL_USER` | Yes | Gmail address used to send emails |
| `GMAIL_APP_PASSWORD` | Yes | Gmail [App Password](https://support.google.com/accounts/answer/185833) (16 characters) |
| `ADMIN_EMAIL` | No | Where admin notifications go (default: GMAIL_USER) |
| `LOGO_URL` | No | Public URL of logo for emails (e.g. Cloudinary) |
| `ALLOWED_ORIGINS` | No | Comma-separated frontend URLs allowed to call API (default: `http://localhost:5000`) |
| `SHEET_WEBHOOK_URL` | No | Apps Script web app URL; when set, every submission is added as a row to the Google Sheet |
| `SHEET_WEBHOOK_TOKEN` | With the URL | Shared secret; must match the `TOKEN` script property in the Apps Script |

### Record submissions in a Google Sheet

1. In the Google account that sends the emails, create a Google Sheet (e.g. "Request Demo leads").
2. In the Sheet: **Extensions → Apps Script**, replace the code with `sheets/Code.gs`, and save.
3. **Project Settings (gear) → Script Properties → Add script property**: `TOKEN` = a long random string (e.g. from `openssl rand -hex 32`).
4. **Deploy → New deployment → Select type: Web app**. Execute as: **Me**. Who has access: **Anyone**. Deploy, approve the permissions, and copy the **Web app URL**.
5. In Vercel, add `SHEET_WEBHOOK_URL` (the Web app URL) and `SHEET_WEBHOOK_TOKEN` (the same string), then redeploy.

The first submission adds the header row. If the Sheet is unreachable, the emails still go out and the error appears in the Vercel logs. After editing `Code.gs`, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.

### 3. Run Locally

**Option A – Without Vercel login:**
```bash
npm run dev:local
```

**Option B – With Vercel (mimics production):**
```bash
npm run dev
```

API will be at: `http://localhost:3001/api/request-demo` (dev:local) or `http://localhost:3000/api/request-demo` (vercel dev)

---

## Project Structure

```
email-service/
├── api/
│   └── request-demo.js       # API handler (Vercel serverless)
├── lib/
│   ├── services/
│   │   ├── emailService.js   # Sends emails via Gmail
│   │   └── sheetService.js   # Appends a row to the Google Sheet
│   └── templates/
│       ├── thankYouTemplate.js
│       └── adminNotificationTemplate.js
├── sheets/
│   └── Code.gs               # Apps Script pasted into the Google Sheet
├── dev-server.js             # Local dev server (no Vercel)
├── package.json
├── vercel.json
└── README.md
```

---

## Deploy to Vercel

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/email-service.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (e.g. with GitHub)
2. Click **Add New** → **Project**
3. Import your `email-service` repository
4. Add these environment variables in Vercel:
   - `GMAIL_USER`
   - `GMAIL_APP_PASSWORD`
   - `ADMIN_EMAIL`
   - `LOGO_URL`
   - `ALLOWED_ORIGINS` (e.g. `https://tapza.ai,https://www.tapza.ai`)
5. Click **Deploy**

Your API will be live at: `https://your-project.vercel.app/api/request-demo`

---

## API Reference

### POST /api/request-demo

**Request body (JSON):**

```json
{
  "fullName": "John Doe",
  "product": "pharmacy-management",
  "email": "john@example.com",
  "phoneNumber": "+1234567890",
  "message": "I'd like to schedule a demo.",
  "marketingConsent": true
}
```

| Field | Required | Description |
|-------|----------|-------------|
| fullName | Yes | User's full name |
| product | Yes | One of: `pharmacy-management`, `hims`, `diagnostics`, `emr` |
| email | Yes | User's email |
| phoneNumber | Yes | User's phone number |
| message | Yes | User's message |
| marketingConsent | No | `true` only if the user ticked the marketing consent box; anything else is recorded as "No" |

**Success response (200):**
```json
{ "success": true }
```

**Error response (400/500):**
```json
{ "success": false, "error": "Error message" }
```

---

## Use in Your Frontend

After deploying, call the API from your frontend:

```javascript
const response = await fetch('https://your-project.vercel.app/api/request-demo', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    fullName: 'John Doe',
    product: 'pharmacy-management',
    email: 'john@example.com',
    phoneNumber: '+1234567890',
    message: 'I would like to schedule a demo.',
  }),
});

const data = await response.json();
if (data.success) {
  // Show success message
} else {
  // Show error: data.error
}
```

**Important:** Add your frontend URL to `ALLOWED_ORIGINS` in Vercel, or you'll get CORS errors.

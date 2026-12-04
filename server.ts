import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { google } from 'googleapis';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory rate limiter: max 5 requests per 15 minutes per IP
const rateLimitMap = new Map<string, { count: number; firstRequestTime: number }>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

/**
 * Robustly normalizes the Google Service Account Private Key:
 * - Strips any leading quotes or unclosed quotes (e.g. "\"-----BEGIN...")
 * - Strips any trailing quotes (e.g. "...END PRIVATE KEY-----\n\"")
 * - Handles JSON pasted service account files
 * - Converts escaped \n and \\n into real newline characters
 * - Guarantees -----BEGIN PRIVATE KEY----- and -----END PRIVATE KEY----- headers
 */
function normalizePrivateKey(rawKey?: string): string {
  if (!rawKey || typeof rawKey !== 'string') {
    return '';
  }

  let key = rawKey.trim();

  // If user pasted the entire service account JSON into GOOGLE_PRIVATE_KEY
  if (key.startsWith('{') && key.endsWith('}')) {
    try {
      const parsed = JSON.parse(key);
      if (parsed.private_key) {
        key = String(parsed.private_key).trim();
      }
    } catch {
      // not JSON, continue
    }
  }

  // Strip ANY leading quotes or escaped quotes (handles unclosed quotes)
  while (key.startsWith('"') || key.startsWith("'") || key.startsWith('\\"')) {
    if (key.startsWith('\\"')) {
      key = key.slice(2).trim();
    } else {
      key = key.slice(1).trim();
    }
  }

  // Strip ANY trailing quotes or escaped quotes
  while (key.endsWith('"') || key.endsWith("'") || key.endsWith('\\"')) {
    if (key.endsWith('\\"')) {
      key = key.slice(0, -2).trim();
    } else {
      key = key.slice(0, -1).trim();
    }
  }

  // Replace literal '\n' and '\\n' with actual newline characters
  key = key.replace(/\\\\n/g, '\n').replace(/\\n/g, '\n').replace(/\r/g, '').trim();

  const beginMarker = '-----BEGIN PRIVATE KEY-----';
  const endMarker = '-----END PRIVATE KEY-----';

  // Ensure headers exist
  if (!key.includes(beginMarker) && !key.includes('-----BEGIN RSA PRIVATE KEY-----')) {
    key = `${beginMarker}\n${key}\n${endMarker}\n`;
  }

  if (!key.endsWith('\n')) {
    key = `${key}\n`;
  }

  return key;
}

/**
 * Cleans the spreadsheet ID in case full URL was passed
 */
function cleanSheetId(id?: string): string {
  if (!id || typeof id !== 'string') return '';
  let cleaned = id.trim();
  while (cleaned.startsWith('"') || cleaned.startsWith("'")) {
    cleaned = cleaned.slice(1).trim();
  }
  while (cleaned.endsWith('"') || cleaned.endsWith("'")) {
    cleaned = cleaned.slice(0, -1).trim();
  }
  const match = cleaned.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (match && match[1]) {
    return match[1];
  }
  return cleaned;
}

// Status check endpoint for Google Sheets credentials
app.get('/api/sheets-status', (_req: Request, res: Response) => {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const rawKey = process.env.GOOGLE_PRIVATE_KEY;
  const rawSheetId = process.env.GOOGLE_SHEET_ID;

  const normalizedKey = normalizePrivateKey(rawKey);
  const targetSheetId = cleanSheetId(rawSheetId);

  const isConfigured = Boolean(
    email && 
    email.length > 0 && 
    normalizedKey && 
    normalizedKey.length > 0 && 
    targetSheetId && 
    targetSheetId.length > 0
  );

  res.json({
    isConfigured,
    hasEmail: Boolean(email && email.length > 0),
    hasKey: Boolean(normalizedKey && normalizedKey.length > 0),
    hasSheetId: Boolean(targetSheetId && targetSheetId.length > 0),
    serviceAccountEmail: email ? `${email.slice(0, 4)}...${email.slice(email.indexOf('@'))}` : null,
    sheetIdMasked: targetSheetId ? `${targetSheetId.slice(0, 6)}...${targetSheetId.slice(-4)}` : null
  });
});

// Contact form submission endpoint
app.post('/api/contact', async (req: Request, res: Response) => {
  try {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();

    // 1. Rate limiting check
    const clientData = rateLimitMap.get(ip);
    if (clientData) {
      if (now - clientData.firstRequestTime < RATE_LIMIT_WINDOW_MS) {
        if (clientData.count >= MAX_REQUESTS_PER_WINDOW) {
          return res.status(429).json({
            success: false,
            error: 'Too many submissions. Please wait 15 minutes before sending another message.',
            code: 'RATE_LIMITED'
          });
        }
        clientData.count += 1;
      } else {
        rateLimitMap.set(ip, { count: 1, firstRequestTime: now });
      }
    } else {
      rateLimitMap.set(ip, { count: 1, firstRequestTime: now });
    }

    const { fullName, email, phoneNumber, subject, message, _gotcha, website_url } = req.body;

    // 2. Honeypot check (Spam protection)
    if (_gotcha || website_url) {
      return res.status(200).json({
        success: true,
        message: "Thank you for reaching out! Your message has been received successfully. I'll get back to you soon.",
        storedIn: 'honeypot_discarded'
      });
    }

    // 3. Validation
    if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid full name (at least 2 characters).'
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid email address.'
      });
    }

    if (!subject || typeof subject !== 'string' || subject.trim().length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a subject (at least 2 characters).'
      });
    }

    if (!message || typeof message !== 'string' || message.trim().length < 5) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a message (at least 5 characters).'
      });
    }

    // 4. Read credentials strictly from server environment variables
    const rawEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const rawKey = process.env.GOOGLE_PRIVATE_KEY;
    const rawSheetId = process.env.GOOGLE_SHEET_ID;

    const serviceAccountEmail = rawEmail?.trim();
    const normalizedPrivateKey = normalizePrivateKey(rawKey);
    const targetSheetId = cleanSheetId(rawSheetId);

    if (!serviceAccountEmail || !normalizedPrivateKey || !targetSheetId) {
      return res.status(400).json({
        success: false,
        error: 'Google Sheets integration is not yet connected. Please configure GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY, and GOOGLE_SHEET_ID in your environment.',
        code: 'CONFIG_REQUIRED',
        missing: {
          GOOGLE_SERVICE_ACCOUNT_EMAIL: !serviceAccountEmail,
          GOOGLE_PRIVATE_KEY: !normalizedPrivateKey,
          GOOGLE_SHEET_ID: !targetSheetId
        }
      });
    }

    // 5. Initialize Google JWT Authentication with normalized private key
    const auth = new google.auth.JWT({
      email: serviceAccountEmail,
      key: normalizedPrivateKey,
      scopes: ['https://www.googleapis.com/auth/spreadsheets']
    });

    const sheets = google.sheets({ version: 'v4', auth });

    // 6. Verify spreadsheet and determine tab title dynamically
    let tabName = 'Sheet1';
    try {
      const meta = await sheets.spreadsheets.get({
        spreadsheetId: targetSheetId,
        fields: 'sheets.properties.title'
      });
      if (meta.data.sheets && meta.data.sheets.length > 0 && meta.data.sheets[0].properties?.title) {
        tabName = meta.data.sheets[0].properties.title;
      }
    } catch (metaErr: any) {
      const metaMsg = metaErr?.message || '';
      if (metaMsg.includes('DECODER routines') || metaMsg.includes('error:1E08010C')) {
        throw new Error('Invalid private key format in GOOGLE_PRIVATE_KEY. Please verify your PEM key credentials.');
      }
      if (metaErr?.code === 403 || metaMsg.includes('The caller does not have permission')) {
        throw new Error('Permission denied. Please share your Google Spreadsheet with your service account email as an Editor.');
      }
      if (metaErr?.code === 404 || metaMsg.includes('Requested entity was not found')) {
        throw new Error('Spreadsheet not found. Please verify GOOGLE_SHEET_ID is correct.');
      }
      console.warn('Could not query sheet metadata, falling back to Sheet1:', metaMsg);
    }

    const rawPhone = phoneNumber && typeof phoneNumber === 'string' && phoneNumber.trim().length > 0 
      ? phoneNumber.trim() 
      : 'N/A';

    // Prevent Google Sheets from interpreting '+' or '=' as formula calculation error
    const phone = (rawPhone.startsWith('+') || rawPhone.startsWith('='))
      ? `'${rawPhone}`
      : rawPhone;

    // Check if spreadsheet has header row; if empty, initialize headers
    try {
      const headerCheck = await sheets.spreadsheets.values.get({
        spreadsheetId: targetSheetId,
        range: `'${tabName}'!A1:H1`
      });
      if (!headerCheck.data.values || headerCheck.data.values.length === 0 || !headerCheck.data.values[0] || headerCheck.data.values[0].length === 0) {
        await sheets.spreadsheets.values.update({
          spreadsheetId: targetSheetId,
          range: `'${tabName}'!A1:H1`,
          valueInputOption: 'USER_ENTERED',
          requestBody: {
            values: [[
              'Submission Date & Time',
              'Full Name',
              'Email Address',
              'Phone Number',
              'Subject',
              'Message',
              'Source',
              'Submission Status'
            ]]
          }
        });
      }
    } catch {
      // Non-fatal, continue with appending row
    }

    const submissionTime = new Date().toISOString();

    // Required columns:
    // 1. Submission Date & Time
    // 2. Full Name
    // 3. Email Address
    // 4. Phone Number
    // 5. Subject
    // 6. Message
    // 7. Source
    // 8. Submission Status
    const rowValues = [
      submissionTime,
      fullName.trim(),
      email.trim(),
      phone,
      subject.trim(),
      message.trim(),
      'Portfolio Website Contact Form',
      'New Lead'
    ];

    // 7. Append row to verified spreadsheet range
    await sheets.spreadsheets.values.append({
      spreadsheetId: targetSheetId,
      range: `'${tabName}'!A:H`,
      valueInputOption: 'USER_ENTERED',
      insertDataOption: 'INSERT_ROWS',
      requestBody: {
        values: [rowValues]
      }
    });

    return res.status(200).json({
      success: true,
      message: "Thank you for reaching out! Your message has been received successfully. I'll get back to you soon.",
      storedIn: 'google_sheets'
    });
  } catch (error: any) {
    console.error('Error submitting to Google Sheets:', error);

    let clientMessage = 'Failed to submit form to Google Sheets.';
    const rawError = error?.message || '';

    if (rawError.includes('DECODER routines') || rawError.includes('error:1E08010C')) {
      clientMessage = 'Private key decoding failed. Please verify that GOOGLE_PRIVATE_KEY contains valid PEM headers (-----BEGIN PRIVATE KEY----- and -----END PRIVATE KEY-----).';
    } else if (error?.code === 403 || rawError.includes('The caller does not have permission')) {
      clientMessage = 'Permission denied by Google Sheets. Please ensure your Google Sheet is shared with your service account email as Editor.';
    } else if (error?.code === 404 || rawError.includes('Requested entity was not found')) {
      clientMessage = 'Google Sheet not found. Please check that GOOGLE_SHEET_ID matches your spreadsheet URL.';
    } else if (rawError) {
      clientMessage = rawError;
    }

    return res.status(500).json({
      success: false,
      error: clientMessage,
      code: 'SHEETS_API_ERROR'
    });
  }
});

// Setup dev server with Vite middlewares or production static serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true }
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}

startServer();

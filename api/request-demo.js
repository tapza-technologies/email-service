import 'dotenv/config';
import { sendThankYouEmail, sendAdminNotification } from '../lib/services/emailService.js';
import { appendToSheet } from '../lib/services/sheetService.js';

const PRODUCT_LABELS = {
  'pharmacy-management': 'Pharmacy Management',
  'hims': 'HIMS (Hospital Information System)',
  'diagnostics': 'Diagnostics (LIMS + RIS)',
  'emr': 'EMR (Clinic Management System)',
};

const EMAIL_RE = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/;
const MAX_LENGTH = { fullName: 100, product: 50, email: 254, phoneNumber: 20, message: 5000 };

function validateBody(body) {
  const errors = [];
  if (!body.fullName?.trim()) errors.push('fullName is required');
  if (!body.product?.trim()) errors.push('product is required');
  if (!body.email?.trim()) errors.push('email is required');
  if (!body.phoneNumber?.trim()) errors.push('phoneNumber is required');
  if (!body.message?.trim()) errors.push('message is required');
  // Exactly one address: commas/semicolons would let one request mail many people.
  if (body.email?.trim() && !EMAIL_RE.test(body.email.trim())) errors.push('email is invalid');
  for (const [field, max] of Object.entries(MAX_LENGTH)) {
    if (String(body[field] ?? '').trim().length > max) errors.push(`${field} is too long`);
  }
  return errors;
}

function getCorsHeaders(req) {
  const origins = process.env.ALLOWED_ORIGINS || 'http://localhost:5000';
  const originList = origins.split(',').map((o) => o.trim()).filter(Boolean);
  const requestOrigin = req.headers?.origin || req.headers?.Origin;
  const allowOrigin = requestOrigin && originList.includes(requestOrigin)
    ? requestOrigin
    : (originList[0] || '*');
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

export default async function handler(req, res) {
  const cors = getCorsHeaders(req);
  Object.entries(cors).forEach(([k, v]) => res.setHeader(k, v));

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const errors = validateBody(body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, error: errors.join(', ') });
    }

    const { fullName, product, email, phoneNumber, message } = body;
    const productLabel = PRODUCT_LABELS[product] || product;
    const submission = {
      fullName: fullName.trim(),
      product: productLabel,
      email: email.trim(),
      phoneNumber: (phoneNumber + '').trim(),
      message: message.trim(),
      // Strict true check: only an explicit tick counts as consent (older site builds don't send it).
      marketingConsent: body.marketingConsent === true,
      submittedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
    };

    // Record first so the lead is kept even if Gmail fails; a Sheet outage must not block the emails.
    await appendToSheet(submission).catch((err) => console.error('Sheet error:', err.message));
    await sendThankYouEmail({ fullName: submission.fullName, email: submission.email });
    await sendAdminNotification(submission);

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Request demo error:', err.message);
    return res.status(500).json({ success: false, error: 'Failed to send emails' });
  }
}

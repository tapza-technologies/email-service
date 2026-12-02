import nodemailer from 'nodemailer';
import { getThankYouHtml } from '../templates/thankYouTemplate.js';
import { getAdminNotificationHtml } from '../templates/adminNotificationTemplate.js';

let transporter = null;

function getTransporter() {
  if (!transporter) {
    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;
    if (!user || !pass) {
      throw new Error('GMAIL_USER and GMAIL_APP_PASSWORD must be set in .env');
    }
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass },
    });
  }
  return transporter;
}

function getLogoForEmail() {
  const url = process.env.LOGO_URL?.trim();
  if (url) return { type: 'url', value: url };
  return { type: 'base64', value: '' };
}

export async function sendThankYouEmail({ fullName, email }) {
  const html = getThankYouHtml({
    fullName,
    logo: getLogoForEmail(),
  });
  const tr = getTransporter();
  await tr.sendMail({
    from: process.env.GMAIL_USER,
    to: email,
    subject: 'Thank you for your interest in Tapza',
    html,
  });
}

export async function sendAdminNotification({ fullName, product, email, phoneNumber, message, marketingConsent, submittedAt }) {
  const adminEmail = process.env.ADMIN_EMAIL || process.env.GMAIL_USER;
  const html = getAdminNotificationHtml({
    fullName,
    product,
    email,
    phoneNumber,
    message,
    marketingConsent,
    submittedAt,
    logo: getLogoForEmail(),
  });
  const tr = getTransporter();
  await tr.sendMail({
    from: process.env.GMAIL_USER,
    to: adminEmail,
    subject: `[Tapza] New Request Demo: ${fullName} – ${product}`,
    html,
  });
}

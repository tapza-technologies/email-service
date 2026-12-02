function getLogoHtml(logo) {
  if (!logo?.value) return '<span style="font-size: 24px; font-weight: 700; color: #6D9EED;">tapza.ai</span>';
  const src = logo.type === 'url' ? logo.value : `data:image/png;base64,${logo.value}`;
  return `<img src="${src}" alt="Tapza" style="height: 36px; width: auto; display: inline-block;" />`;
}

function escapeHtml(str) {
  return String(str || '').replace(/[<>&"']/g, (c) => {
    const m = { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' };
    return m[c] || c;
  });
}

export function getAdminNotificationHtml({ fullName, product, email, phoneNumber, message, marketingConsent, submittedAt, logo }) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Request Demo submission</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f8fafc; color: #1e293b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafc;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 560px; background: #ffffff; border-radius: 16px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);">
          <tr>
            <td style="padding: 40px 40px 24px 40px; text-align: center;">
              ${getLogoHtml(logo)}
            </td>
          </tr>
          <tr>
            <td style="padding: 0 40px 24px 40px;">
              <h1 style="margin: 0 0 24px 0; font-size: 20px; font-weight: 700; color: #0f172a;">
                New Request Demo submission
              </h1>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
                <tr>
                  <td style="padding: 14px 20px; background: #f8fafc; font-size: 13px; font-weight: 600; color: #64748b;">Full Name</td>
                  <td style="padding: 14px 20px; font-size: 15px; color: #0f172a;">${escapeHtml(fullName)}</td>
                </tr>
                <tr>
                  <td style="padding: 14px 20px; background: #f8fafc; font-size: 13px; font-weight: 600; color: #64748b;">Product</td>
                  <td style="padding: 14px 20px; font-size: 15px; color: #0f172a;">${escapeHtml(product)}</td>
                </tr>
                <tr>
                  <td style="padding: 14px 20px; background: #f8fafc; font-size: 13px; font-weight: 600; color: #64748b;">Email</td>
                  <td style="padding: 14px 20px; font-size: 15px; color: #0f172a;"><a href="mailto:${escapeHtml(email)}" style="color: #6D9EED; text-decoration: none;">${escapeHtml(email)}</a></td>
                </tr>
                <tr>
                  <td style="padding: 14px 20px; background: #f8fafc; font-size: 13px; font-weight: 600; color: #64748b;">Phone</td>
                  <td style="padding: 14px 20px; font-size: 15px; color: #0f172a;">${escapeHtml(phoneNumber)}</td>
                </tr>
                <tr>
                  <td style="padding: 14px 20px; background: #f8fafc; font-size: 13px; font-weight: 600; color: #64748b;">Message</td>
                  <td style="padding: 14px 20px; font-size: 15px; color: #0f172a; white-space: pre-wrap;">${escapeHtml(message)}</td>
                </tr>
                <tr>
                  <td style="padding: 14px 20px; background: #f8fafc; font-size: 13px; font-weight: 600; color: #64748b;">Marketing consent</td>
                  <td style="padding: 14px 20px; font-size: 15px; color: #0f172a;">${marketingConsent ? 'Yes' : 'No'} (Email, WhatsApp, RCS)</td>
                </tr>
                <tr>
                  <td style="padding: 14px 20px; background: #f8fafc; font-size: 13px; font-weight: 600; color: #64748b;">Submitted at</td>
                  <td style="padding: 14px 20px; font-size: 15px; color: #0f172a;">${escapeHtml(submittedAt)}</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 0 40px 40px 40px;">
              <p style="margin: 0; font-size: 13px; color: #94a3b8;">
                Sent from tapza.ai Request Demo form
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

function getLogoHtml(logo) {
  if (!logo?.value) return '<span style="font-size: 24px; font-weight: 700; color: #6D9EED;">tapza.ai</span>';
  const src = logo.type === 'url' ? logo.value : `data:image/png;base64,${logo.value}`;
  return `<img src="${src}" alt="Tapza" style="height: 36px; width: auto; display: inline-block;" />`;
}

export function getThankYouHtml({ fullName, logo }) {
  const escapedName = String(fullName || '').replace(/[<>&"']/g, (c) => {
    const m = { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' };
    return m[c] || c;
  });

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank you for your interest</title>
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
            <td style="padding: 0 40px 32px 40px;">
              <h1 style="margin: 0 0 16px 0; font-size: 22px; font-weight: 700; color: #0f172a; line-height: 1.4;">
                Hi ${escapedName},
              </h1>
              <p style="margin: 0 0 16px 0; font-size: 16px; line-height: 1.6; color: #475569;">
                Thank you for your interest in Tapza! We received your demo request and our team will get in touch with you shortly.
              </p>
              <p style="margin: 0 0 24px 0; font-size: 16px; line-height: 1.6; color: #475569;">
                Tapza is an AI-native healthcare operating system that connects clinics, hospitals, pharmacies, and diagnostic labs on one intelligent platform. We're excited to show you how we can help.
              </p>
              <table role="presentation" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="border-radius: 12px; background: #6D9EED;">
                    <a href="https://tapza.ai" style="display: inline-block; padding: 14px 28px; font-size: 16px; font-weight: 600; color: #ffffff; text-decoration: none;">Visit tapza.ai</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 24px 40px 40px 40px; border-top: 1px solid #e2e8f0;">
              <p style="margin: 0; font-size: 14px; color: #64748b;">
                Questions? Reach us at <a href="mailto:Hello@tapza.in" style="color: #6D9EED; text-decoration: none;">Hello@tapza.in</a>
              </p>
              <p style="margin: 8px 0 0 0; font-size: 12px; color: #94a3b8;">
                © ${new Date().getFullYear()} Tapza Technologies. All rights reserved.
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

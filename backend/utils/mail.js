import sgMail from '@sendgrid/mail';

const SENDGRID_KEY = process.env.SENDGRID_API_KEY;
const FROM_EMAIL = process.env.SENDGRID_FROM || 'no-reply@example.com';

if (SENDGRID_KEY) {
  try {
    sgMail.setApiKey(SENDGRID_KEY);
  } catch (e) {
    console.warn('Failed to set SendGrid API key:', e.message || e);
  }
} else {
  console.warn('SENDGRID_API_KEY not set; email sending disabled');
}

export const sendInvitationEmail = async ({ to, storeName, joinCode, inviterName }) => {
  if (!SENDGRID_KEY) {
    console.warn('Skipping sendInvitationEmail: no SendGrid API key configured');
    return false;
  }

  const subject = `${inviterName || 'A store owner'} invited you to join ${storeName}`;
  const html = `
    <p>Hi,</p>
    <p>${inviterName || 'Someone'} has invited you to join the store <strong>${storeName}</strong>.</p>
    <p>Use the following code to join the store in the app:</p>
    <p style="font-size:18px; font-weight:bold;">${joinCode}</p>
    <p>Or click the link below to open the Join Store page:</p>
    <p><a href="/app/join">Open Join Store</a></p>
    <p>If you didn't expect this, you can ignore this message.</p>
    <p>Thanks</p>
  `;

  const msg = {
    to,
    from: FROM_EMAIL,
    subject,
    html
  };

  try {
    await sgMail.send(msg);
    return true;
  } catch (err) {
    console.error('SendGrid send error:', err?.response?.body || err.message || err);
    return false;
  }
};

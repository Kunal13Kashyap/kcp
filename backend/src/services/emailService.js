const nodemailer = require('nodemailer');

module.exports = async function sendEnquiryEmail(enquiry) {
  const host = process.env.SMTP_HOST;
  if (!host || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn('SMTP not configured — skipping email notification.');
    return;
  }

  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE || 'false') === 'true',
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  const lines = [
    `Name: ${enquiry.name}`,
    `Company: ${enquiry.companyName || '—'}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone}`,
    `Project Type: ${enquiry.projectType || '—'}`,
    `Project Location: ${enquiry.projectLocation || '—'}`,
    '',
    enquiry.message,
  ];

  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: process.env.ENQUIRY_NOTIFY_EMAIL,
    subject: `New Project Enquiry — ${enquiry.name}${enquiry.companyName ? ` (${enquiry.companyName})` : ''}`,
    text: lines.join('\n'),
    replyTo: enquiry.email,
  });
};

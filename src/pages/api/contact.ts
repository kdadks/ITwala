import type { NextApiRequest, NextApiResponse } from 'next';
import { createTransport } from 'nodemailer';
import { sanitizeText, sanitizeEmail } from '@/utils/sanitize';
import { applyRateLimit } from '@/lib/rateLimit';
import { contactSchema } from '@/utils/validation';

const generateEnquiryId = (): string => {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ITW-${datePart}-${randPart}`;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  if (!applyRateLimit(req, res)) return;

  try {
    const validated = contactSchema.parse(req.body);
    const {
      name,
      email,
      phone,
      subject,
      message,
      toEmail,
      service,
      courseName,
      consultingType,
      companyName,
      country,
      jobTitle,
      companySize,
      preferredContact,
      sourcePage,
      utmSource,
      utmMedium,
      utmCampaign,
      formType,
      marketingConsent,
    } = validated;

    const safeName = sanitizeText(name);
    const safeEmail = sanitizeEmail(email);
    const safeSubject = sanitizeText(subject);
    const safeMessage = sanitizeText(message);
    const defaultRecipient =
      process.env.CONTACT_EMAIL || process.env.SMTP_FROM || 'contact@it-wala.com';
    const safeToEmail = sanitizeEmail(toEmail || defaultRecipient);

    if (!safeEmail || !safeToEmail) {
      return res.status(400).json({ message: 'Invalid email address' });
    }

    const enquiryId = generateEnquiryId();
    const submittedAt = new Date().toISOString();

    const extraRows = [
      service ? `<tr><td style="padding:4px 8px;"><strong>Track:</strong></td><td style="padding:4px 8px;">${sanitizeText(service)}</td></tr>` : '',
      consultingType ? `<tr><td style="padding:4px 8px;"><strong>Service of Interest:</strong></td><td style="padding:4px 8px;">${sanitizeText(consultingType)}</td></tr>` : '',
      courseName ? `<tr><td style="padding:4px 8px;"><strong>Course:</strong></td><td style="padding:4px 8px;">${sanitizeText(courseName)}</td></tr>` : '',
      companyName ? `<tr><td style="padding:4px 8px;"><strong>Company:</strong></td><td style="padding:4px 8px;">${sanitizeText(companyName)}</td></tr>` : '',
      jobTitle ? `<tr><td style="padding:4px 8px;"><strong>Job Title:</strong></td><td style="padding:4px 8px;">${sanitizeText(jobTitle)}</td></tr>` : '',
      companySize ? `<tr><td style="padding:4px 8px;"><strong>Company Size:</strong></td><td style="padding:4px 8px;">${sanitizeText(companySize)}</td></tr>` : '',
      country ? `<tr><td style="padding:4px 8px;"><strong>Country:</strong></td><td style="padding:4px 8px;">${sanitizeText(country)}</td></tr>` : '',
      preferredContact ? `<tr><td style="padding:4px 8px;"><strong>Preferred Contact:</strong></td><td style="padding:4px 8px;">${sanitizeText(preferredContact)}</td></tr>` : '',
      sourcePage ? `<tr><td style="padding:4px 8px;"><strong>Originating Page:</strong></td><td style="padding:4px 8px;">${sanitizeText(sourcePage)}</td></tr>` : '',
      formType ? `<tr><td style="padding:4px 8px;"><strong>Form Type:</strong></td><td style="padding:4px 8px;">${sanitizeText(formType)}</td></tr>` : '',
      typeof marketingConsent === 'boolean' ? `<tr><td style="padding:4px 8px;"><strong>Marketing Consent:</strong></td><td style="padding:4px 8px;">${marketingConsent ? 'Yes (double opt-in required before marketing emails)' : 'No'}</td></tr>` : '',
      utmSource ? `<tr><td style="padding:4px 8px;"><strong>UTM Source:</strong></td><td style="padding:4px 8px;">${sanitizeText(utmSource)}</td></tr>` : '',
      utmMedium ? `<tr><td style="padding:4px 8px;"><strong>UTM Medium:</strong></td><td style="padding:4px 8px;">${sanitizeText(utmMedium)}</td></tr>` : '',
      utmCampaign ? `<tr><td style="padding:4px 8px;"><strong>UTM Campaign:</strong></td><td style="padding:4px 8px;">${sanitizeText(utmCampaign)}</td></tr>` : '',
    ]
      .filter(Boolean)
      .join('');

    const transporter = createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '465'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: safeToEmail,
      replyTo: safeEmail,
      subject: `[${enquiryId}] ${safeSubject}`,
      html: `
        <h2>New Website Enquiry (${enquiryId})</h2>
        <p><strong>Submitted:</strong> ${submittedAt}</p>
        <table style="border-collapse:collapse;margin:12px 0;">
          <tr><td style="padding:4px 8px;"><strong>Name:</strong></td><td style="padding:4px 8px;">${safeName}</td></tr>
          <tr><td style="padding:4px 8px;"><strong>Email:</strong></td><td style="padding:4px 8px;">${safeEmail}</td></tr>
          <tr><td style="padding:4px 8px;"><strong>Phone:</strong></td><td style="padding:4px 8px;">${phone ? sanitizeText(phone) : 'Not provided'}</td></tr>
          <tr><td style="padding:4px 8px;"><strong>Subject:</strong></td><td style="padding:4px 8px;">${safeSubject}</td></tr>
          ${extraRows}
        </table>
        <p><strong>Message / Challenge:</strong></p>
        <p style="white-space:pre-wrap;">${safeMessage}</p>
      `,
    });

    return res.status(200).json({ message: 'Enquiry sent successfully', enquiryId });
  } catch (error: any) {
    const isDev = process.env.NODE_ENV === 'development';
    return res.status(500).json({
      message: 'Error sending email',
      ...(isDev && { error: error.message }),
    });
  }
}

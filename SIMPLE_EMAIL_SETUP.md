# Simple Email Setup Guide

## Current Implementation: FormSubmit.co (No Setup Required)

The form now uses **FormSubmit.co** - a free service that accepts form submissions and forwards them via email. **No signup or API keys needed!**

### How it works:
- Form submissions are sent directly to `sbhalani132@gmail.com`
- You receive all form details in your inbox
- The user gets a confirmation message
- **No configuration needed** - it works immediately!

### Limitations:
- Uses FormSubmit's email service (not your domain)
- Free tier has rate limits
- Confirmation emails come from FormSubmit

---

## Option 2: Custom Backend with Your Domain (Recommended for Production)

If you want to use your domain for emails (e.g., `noreply@yourdomain.com`), you'll need a simple backend. Here are the easiest options:

### Option A: Vercel Serverless Function (Recommended)

1. **Create API route** at `api/send-email.ts`:

```typescript
import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, company, industry, message, timeline } = req.body;

  // Create transporter using your email service
  const transporter = nodemailer.createTransport({
    service: 'gmail', // or your email service
    auth: {
      user: process.env.EMAIL_USER, // sbhalani132@gmail.com
      pass: process.env.EMAIL_APP_PASSWORD, // Gmail App Password
    },
  });

  try {
    // Send notification to you
    await transporter.sendMail({
      from: `"${name}" <${email}>`,
      to: 'sbhalani132@gmail.com',
      subject: `New Contact Form: ${name}`,
      text: `
Name: ${name}
Email: ${email}
Company: ${company || 'Not provided'}
Industry: ${industry || 'Not provided'}
Timeline: ${timeline || 'Not specified'}

Message:
${message}
      `,
      replyTo: email,
    });

    // Send confirmation to user
    await transporter.sendMail({
      from: '"Smit Bhalani" <noreply@yourdomain.com>',
      to: email,
      subject: 'Thank you for contacting Smit Bhalani',
      text: `
Hi ${name},

Thank you for reaching out! I've received your message and will get back to you within 24 hours.

Best regards,
Smit Bhalani
      `,
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Email error:', error);
    return res.status(500).json({ error: 'Failed to send email' });
  }
}
```

2. **Install dependencies**:
```bash
npm install nodemailer @vercel/node
```

3. **Set environment variables** in Vercel:
- `EMAIL_USER`: sbhalani132@gmail.com
- `EMAIL_APP_PASSWORD`: Your Gmail App Password

4. **Update frontend** to call `/api/send-email` instead of FormSubmit

### Option B: Netlify Functions

Similar to Vercel, create a function at `netlify/functions/send-email.ts`

### Option C: Simple Node.js Backend

Create a simple Express server:

```javascript
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/send-email', async (req, res) => {
  // Same email sending logic as above
});

app.listen(3001, () => console.log('Server running on port 3001'));
```

---

## Gmail App Password Setup

To use Gmail with nodemailer:

1. Go to Google Account → Security
2. Enable 2-Step Verification
3. Go to App Passwords
4. Generate a new app password for "Mail"
5. Use this password in your backend (not your regular Gmail password)

---

## Using Your Domain for Emails

To send from `noreply@yourdomain.com`:

1. **Set up email service** (Gmail, SendGrid, Mailgun, etc.)
2. **Configure DNS records** (SPF, DKIM) for your domain
3. **Use SMTP settings** in your backend
4. **Update the `from` field** in nodemailer configuration

---

## Current Status

✅ **FormSubmit.co is active** - works immediately, no setup needed
⚠️ For production with custom domain, use Option A (Vercel Functions) or Option B (Netlify Functions)


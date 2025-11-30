# EmailJS Setup Guide

This guide will help you set up EmailJS to enable contact form email notifications.

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (200 emails/month free)
3. Verify your email address

## Step 2: Add Email Service

1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail recommended)
4. Connect your Gmail account (sbhalani132@gmail.com)
5. Copy the **Service ID** (you'll need this)

## Step 3: Create Email Templates

You need to create **2 email templates**:

### Template 1: Notification Email (to you)

1. Go to **Email Templates** → **Create New Template**
2. Name it: "Contact Form Notification"
3. Use this template:

**Subject:**
```
New Contact Form Submission from {{from_name}}
```

**Content:**
```
You have received a new contact form submission:

Name: {{from_name}}
Email: {{from_email}}
Company: {{company}}
Industry: {{industry}}
Timeline: {{timeline}}

Message:
{{message}}

---
Reply directly to this email to respond to {{from_name}}.
```

4. Set **To Email** to: `sbhalani132@gmail.com`
5. Set **From Name** to: `{{from_name}}`
6. Set **Reply To** to: `{{from_email}}`
7. Copy the **Template ID**

### Template 2: Confirmation Email (to user)

1. Create another template: "Contact Form Confirmation"
2. Use this template:

**Subject:**
```
Thank you for contacting Smit Bhalani
```

**Content:**
```
Hi {{to_name}},

Thank you for reaching out! I've received your message and will get back to you within 24 hours.

I'll review your inquiry and respond as soon as possible.

Best regards,
Smit Bhalani

---
This is an automated message. Please do not reply to this email.
If you need to reach me directly, email: sbhalani132@gmail.com
```

4. Set **To Email** to: `{{to_email}}`
5. Set **From Name** to: `Smit Bhalani (No Reply)`
6. Set **From Email** to: `noreply@yourdomain.com` (or use EmailJS default)
7. Copy the **Template ID**

## Step 4: Get Your Public Key

1. Go to **Account** → **General**
2. Copy your **Public Key** (also called API Key)

## Step 5: Add Environment Variables

1. Create a `.env` file in the root of your project (if it doesn't exist)
2. Add these variables:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_NOTIFICATION_TEMPLATE_ID=your_notification_template_id_here
VITE_EMAILJS_CONFIRMATION_TEMPLATE_ID=your_confirmation_template_id_here
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
```

3. Replace the placeholder values with your actual IDs from EmailJS

## Step 6: Test the Form

1. Start your development server: `npm run dev`
2. Go to the contact page
3. Fill out and submit the form
4. Check:
   - You receive an email at sbhalani132@gmail.com
   - The user receives a confirmation email
   - The thank you message appears on the page

## Troubleshooting

- **Emails not sending**: Check that all environment variables are set correctly
- **Template errors**: Make sure template variable names match exactly (case-sensitive)
- **Service connection**: Verify your email service is connected in EmailJS dashboard
- **Rate limits**: Free tier allows 200 emails/month

## Security Note

Never commit your `.env` file to version control. It should be in `.gitignore`.


# Contact Form Setup Guide

The contact form is now fully functional with form validation, loading states, and success/error feedback. Here are the different ways to configure email sending:

## Option 1: Webhook Service (Recommended for Azure)

This is the simplest approach and works well with Azure deployment:

1. **Set up a webhook service** using one of these platforms:
   - **Zapier**: Create a webhook trigger that sends emails
   - **Make.com (Integromat)**: Create a scenario with webhook trigger
   - **n8n**: Self-hosted automation platform
   - **Azure Logic Apps**: Native Azure service

2. **Configure the webhook** to:
   - Receive the contact form data
   - Send an email to your business email
   - Optionally save to a database or CRM

3. **Set environment variable**:
   ```bash
   CONTACT_WEBHOOK_URL=https://your-webhook-url.com/contact
   ```

## Option 2: Email Service APIs

### SendGrid
```bash
npm install @sendgrid/mail
```

Update `app/api/contact/route.ts`:
```typescript
import sgMail from '@sendgrid/mail'

sgMail.setApiKey(process.env.SENDGRID_API_KEY!)

async function sendEmail(data: z.infer<typeof contactSchema>) {
  const msg = {
    to: 'hello@safrplus.dev',
    from: 'noreply@safrplus.dev', // Verified sender
    subject: `New Contact Form Submission from ${data.name}`,
    text: `
      Name: ${data.name}
      Email: ${data.email}
      Message: ${data.message}
    `,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Message:</strong></p>
      <p>${data.message.replace(/\n/g, '<br>')}</p>
    `,
  }
  
  await sgMail.send(msg)
}
```

### Resend
```bash
npm install resend
```

Update `app/api/contact/route.ts`:
```typescript
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

async function sendEmail(data: z.infer<typeof contactSchema>) {
  await resend.emails.send({
    from: 'SAFR+ Contact Form <noreply@safrplus.dev>',
    to: ['hello@safrplus.dev'],
    subject: `New Contact Form Submission from ${data.name}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Message:</strong></p>
      <p>${data.message.replace(/\n/g, '<br>')}</p>
    `,
  })
}
```

## Option 3: EmailJS (Client-side)

For simple setups without server-side email:

1. **Sign up at EmailJS.com**
2. **Create an email template**
3. **Add environment variables**:
   ```bash
   EMAILJS_PUBLIC_KEY=your_public_key
   EMAILJS_SERVICE_ID=your_service_id
   EMAILJS_TEMPLATE_ID=your_template_id
   ```

4. **Update the contact form** to use EmailJS instead of the API route.

## Option 4: SMTP (Direct Email)

For direct SMTP sending:

```bash
npm install nodemailer
```

Update `app/api/contact/route.ts`:
```typescript
import nodemailer from 'nodemailer'

async function sendEmail(data: z.infer<typeof contactSchema>) {
  const transporter = nodemailer.createTransporter({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: process.env.CONTACT_EMAIL,
    subject: `New Contact Form Submission from ${data.name}`,
    text: `
      Name: ${data.name}
      Email: ${data.email}
      Message: ${data.message}
    `,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Message:</strong></p>
      <p>${data.message.replace(/\n/g, '<br>')}</p>
    `,
  })
}
```

## Azure Deployment Configuration

For Azure deployment, add the environment variables in your Azure App Service:

1. Go to Azure Portal → Your App Service
2. Navigate to Settings → Configuration
3. Add Application settings:
   - `CONTACT_WEBHOOK_URL` (if using webhook)
   - `SENDGRID_API_KEY` (if using SendGrid)
   - `RESEND_API_KEY` (if using Resend)
   - Or other email service keys

## Development Mode

In development mode, the form will log submissions to the console instead of sending emails. This allows you to test the form functionality without setting up email services.

## Features Implemented

✅ **Form Validation**: Using Zod schema validation
✅ **Loading States**: Shows spinner during submission
✅ **Success/Error Feedback**: Toast notifications and inline messages
✅ **Accessibility**: Proper labels and error messages
✅ **TypeScript**: Fully typed with proper error handling
✅ **Responsive Design**: Works on all screen sizes
✅ **Security**: Input validation and sanitization

The contact form is now production-ready and can be easily configured for your preferred email service! 
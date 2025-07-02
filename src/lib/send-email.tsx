import { Resend } from 'resend'

import { env } from '@/env'
import { ReactNode } from 'react'

const resend = new Resend(env.EMAIL_SERVER_PASSWORD)

interface EmailAttachment {
  path: string
  filename: string
}

interface SendEmailParams {
  email: string
  subject: string
  body: ReactNode
  attachments?: EmailAttachment[]
}

/**
 * Sends an email using the Resend service
 *
 * @param params.email - Recipient email address
 * @param params.subject - Email subject line
 * @param params.body - React component or JSX for email body
 * @param params.attachments - Optional array of file attachments
 *
 * @throws {Error} When email sending fails
 *
 * @example
 * await sendEmail({
 *   email: 'user@example.com',
 *   subject: 'Welcome to AthletePath',
 *   body: <WelcomeEmail userName="John" />,
 *   attachments: [{ path: '/path/to/file.pdf', filename: 'guide.pdf' }]
 * });
 */

export async function sendEmail({ email, subject, body, attachments = [] }: SendEmailParams): Promise<void> {
  try {
    const emailConfig = {
      from: env.EMAIL_FROM,
      to: email,
      subject,
      react: body,
      // Only include attachments if there are any
      ...(attachments.length > 0 && { attachments })
    }

    // @ts-ignore
    const { error } = await resend.emails.send(emailConfig)

    if (error) {
      throw new Error(`Failed to send email to ${email}: ${error.message}`)
    }
  } catch (err) {
    // Re-throw if it's already our custom error
    if (err instanceof Error && err.message.includes('Failed to send email')) {
      throw err
    }

    // Handle unexpected errors
    const errorMessage = err instanceof Error ? err.message : 'Unknown error'
    throw new Error(`Email service error: ${errorMessage}`)
  }
}

// TODO: implement me
// export async function batchSendEmails(
//   emails: {
//     to: string;
//     subject: string;
//     body: ReactNode;
//   }[]
// ) {
//   const { error } = await resend.batch.send(
//     emails.map((email) => ({
//       from: EMAIL_FROM,
//       to: email.to,
//       subject: email.subject,
//       react: email.body,
//     })
//   );
//   if (error) {
//     throw error;
//   }
// }

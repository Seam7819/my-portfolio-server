import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

type ContactMailPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth:
    process.env.SMTP_USER && process.env.SMTP_PASS
      ? {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        }
      : undefined,
});

export const buildContactEmailOptions = (payload: ContactMailPayload) => ({
  from: process.env.SMTP_FROM || process.env.SMTP_USER || "portfolio@localhost",
  to: process.env.CONTACT_TO_EMAIL || "sultan.seam23@gmail.com",
  replyTo: payload.email,
  subject: `New contact message: ${payload.subject}`,
  text: [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Subject: ${payload.subject}`,
    "",
    payload.message,
  ].join("\n"),
  html: `
    <div style="font-family: Arial, sans-serif; line-height: 1.6;">
      <h3>New contact message</h3>
      <p><strong>Name:</strong> ${payload.name}</p>
      <p><strong>Email:</strong> ${payload.email}</p>
      <p><strong>Subject:</strong> ${payload.subject}</p>
      <hr />
      <p>${payload.message.replace(/\n/g, "<br />")}</p>
    </div>
  `,
});

export const sendContactEmail = async (payload: ContactMailPayload) => {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn("⚠️ SMTP credentials are not configured. Skipping email delivery.");
    return { success: false, skipped: true };
  }

  const mailOptions = buildContactEmailOptions(payload);
  await transporter.sendMail(mailOptions);

  return { success: true, skipped: false };
};

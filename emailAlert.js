require("dotenv").config();
const nodemailer = require("nodemailer");
console.log("SMTP_USER:", process.env.SMTP_USER);
console.log("SMTP_PASS:", process.env.SMTP_PASS ? "LOADED" : "MISSING");
class MailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async sendEmail({ to, subject, text, html }) {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to,
      subject,
      text,
      html: html || text,
    };

    const info = await this.transporter.sendMail(mailOptions);
    return { success: true, messageId: info.messageId };
  }

  async sendNotificationEmail(to, subject, message) {
    return this.sendEmail({
      to,
      subject,
      text: message,
      html: `
        <div style="font-family: Arial; padding: 16px">
          <h2>${subject}</h2>
          <p>${message}</p>
          <hr />
          <small>This is an automated email</small>
        </div>
      `,
    });
  }
}

module.exports = new MailService();

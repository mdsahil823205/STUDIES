# 📧 Nodemailer Integration Guide (Beginner to Production — Node.js + Express)

Ye guide kisi bhi **Node.js / Express.js** project mein **Nodemailer** integrate karne ka sabse aasaan aur clean tareeka batati hai. Chahe aapko **Welcome Email**, **OTP Verification**, **Password Reset**, ya **Contact Form** banana ho—is `README.md` ko follow karke aap 5 minute mein real emails bhej sakte hain.

---

## 📚 Table of Contents

1. [What is Nodemailer?](#-what-is-nodemailer)
2. [Prerequisites & Installation](#-prerequisites--installation)
3. [Step 1: Gmail App Password Setup (Most Important!)](#-step-1-gmail-app-password-setup-most-important)
4. [Step 2: Environment Variables (`.env`)](#-step-2-environment-variables-env)
5. [Step 3: Create Reusable Email Service (`mailer.js`)](#-step-3-create-reusable-email-service-mailerjs)
6. [Step 4: Integrate with Express API (`server.js`)](#-step-4-integrate-with-express-api-serverjs)
7. [Step 5: Test Your API (Postman / Thunder Client)](#-step-5-test-your-api-postman--thunder-client)
8. [Bonus: Sending HTML Emails & Attachments](#-bonus-sending-html-emails--attachments)
9. [⚠️ Common Errors & Quick Fixes](#️-common-errors--quick-fixes)
10. [✅ Security & Production Checklist](#-security--production-checklist)

---

## 🤔 What is Nodemailer?

**Nodemailer** Node.js ka sabse popular module hai jiski madad se aap apne backend server se real emails bhej sakte hain—bilkul free aur bina kisi complex setup ke (SMTP protocol ke zariye, jaise Gmail, Outlook, ya Resend/SendGrid).

---

## 🛠️ Prerequisites & Installation

Apne Node.js project folder mein ye packages install karein:

```bash
npm install nodemailer express dotenv
```

Agar aap ES Modules (`import`/`export`) use kar rahe hain, toh `package.json` mein `"type": "module"` zaroor add karein:

```json
{
  "type": "module",
  "scripts": {
    "dev": "nodemon server.js"
  }
}
```

---

## 🔑 Step 1: Gmail App Password Setup (Most Important!)

Google security ki wajah se aap apna **normal Gmail login password** Nodemailer mein use **nahi** kar sakte. Iske liye aapko ek 16-digit **App Password** banana padega:

1. Apne Google Account par jayein: [myaccount.google.com](https://myaccount.google.com)
2. Left menu mein **Security** par click karein.
3. **2-Step Verification** ko **ON** karein (bina iske App Password option nahi dikhta).
4. Search bar mein **"App passwords"** search karein aur open karein.
5. App name mein kuch bhi likhein (e.g., `NodeMailerApp`) aur **Create** dabayein.
6. Screen par ek **16-letter password** aayega (e.g., `abcd efgh ijkl mnop`). Ise bina spaces ke copy kar lein (`abcdefghijklmnop`).

---

## 🔐 Step 2: Environment Variables (`.env`)

Apne project ke root folder mein `.env` file banayein aur apni email details daalein:

```env
PORT=8000
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=abcdefghijklmnop
```

> ⚠️ **Zaroori:** Apni `.gitignore` file mein `.env` zaroor likhein taaki aapka App Password GitHub par upload na ho!

---

## ⚙️ Step 3: Create Reusable Email Service (`config/mailer.js`)

Alag file banane ka fayda ye hai ki aap `sendEmail()` function ko poore project mein kahin bhi (Signup controller, Forgot Password, Contact Form, ya AI Agent Tool) aasaani se reuse kar sakte hain:

```javascript
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// 1. Create Transporter (Gmail SMTP setup)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// 2. Reusable function to send email
export const sendEmail = async ({ to, subject, text, html }) => {
  try {
    const mailOptions = {
      from: `"My App" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent:", info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("❌ Email error:", error.message);
    return { success: false, error: error.message };
  }
};
```

---

## 🚀 Step 4: Integrate with Express API (`server.js`)

Ab is `sendEmail` function ko apne Express route mein connect karein:

```javascript
import express from "express";
import dotenv from "dotenv";
import { sendEmail } from "./config/mailer.js";

dotenv.config();

const app = express();
app.use(express.json());

app.post("/api/send-email", async (req, res) => {
  const { to, subject, message } = req.body;

  if (!to || !subject || !message) {
    return res.status(400).json({
      success: false,
      error: "Please provide 'to', 'subject', and 'message'",
    });
  }

  const result = await sendEmail({
    to,
    subject,
    text: message,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
        <h2 style="color: #333;">${subject}</h2>
        <p style="font-size: 16px; color: #555;">${message}</p>
        <hr style="border: none; border-top: 1px solid #eee;" />
        <small style="color: #999;">Sent via Nodemailer + Node.js</small>
      </div>
    `,
  });

  if (!result.success) {
    return res.status(500).json(result);
  }

  return res.status(200).json({
    success: true,
    message: "Email sent successfully!",
    messageId: result.messageId,
  });
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

---

## 🧪 Step 5: Test Your API (Postman / Thunder Client)

1. Server start karein:
   ```bash
   node server.js
   ```
2. Postman ya Thunder Client mein request bhejein:
   - **Method:** `POST`
   - **URL:** `http://localhost:8000/api/send-email`
   - **Body (`raw` → `JSON`):**
     ```json
     {
       "to": "receiver_email@gmail.com",
       "subject": "Welcome to My App!",
       "message": "Hello! Nodemailer integration successful."
     }
     ```
3. Receiver ka Inbox (ya Spam folder) check karein—email aa chuka hoga!

---

## 📎 Bonus: Sending Attachments

Agar aapko email ke saath PDF ya image bhejni ho, toh `mailOptions` mein `attachments` array add kar dein:

```javascript
attachments: [
  {
    filename: "report.pdf",
    path: "./files/report.pdf", // Local file path
  },
]
```

---

## ⚠️ Common Errors & Quick Fixes

| Error | Wajah (Reason) | Solution |
| :--- | :--- | :--- |
| **`Invalid login: 535-5.7.8`** | Normal Gmail password daal diya ya App Password galat hai | 2-Step Verification ON karke naya **16-digit App Password** banayein aur bina space ke `.env` mein daalein. |
| **`Missing credentials for "PLAIN"`** | `.env` file load nahi hui | File ke top par `dotenv.config()` call karein aur check karein ki `.env` root folder mein hi hai. |
| **`ECONNREFUSED` / Timeout** | Network/firewall port block kar raha hai | `service: "gmail"` use karein ya production mein Resend/SendGrid/Brevo jaise SMTP provider try karein. |
| **Email Spam folder mein ja raha hai** | Sender domain aur content basic hai | Real production apps mein custom domain + proper SPF/DKIM records (via Resend, Brevo, AWS SES) use karein. |

---

## ✅ Security & Production Checklist

- [ ] `.env` file ko `.gitignore` mein add kiya hai
- [ ] Gmail ka normal password nahi, **App Password** use kiya hai
- [ ] `try/catch` error handling lagayi hai taaki email fail hone par server crash na ho
- [ ] High-volume production apps (500+ emails/day) ke liye Gmail ki jagah **Resend**, **Brevo**, ya **AWS SES** par switch karne ka plan rakha hai
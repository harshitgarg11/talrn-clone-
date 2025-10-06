require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5001;

// In-memory storage for OTPs. In a real app, use a database.
const otpStorage = {};

// 1. Nodemailer Transporter Setup for GMAIL
// This now uses your Gmail account to send emails.
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER, // Your Gmail address from .env file
    pass: process.env.GMAIL_PASS, // Your Gmail App Password from .env file
  },
});

// 2. API Endpoint to send OTP
app.post('/api/join/send-otp', async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStorage[email] = { otp, timestamp: Date.now() + 300000 }; // 5-minute expiry

  console.log(`Generated OTP for ${email}: ${otp}`);

  const mailOptions = {
    from: `"Talrn Clone" <${process.env.GMAIL_USER}>`,
    to: email, // The user's email address
    subject: 'Your One-Time Password (OTP) for Talrn',
    html: `
        <div style="font-family: sans-serif; text-align: center; padding: 20px;">
            <h2>Welcome to Talrn!</h2>
            <p>Your One-Time Password (OTP) is:</p>
            <p style="font-size: 24px; font-weight: bold; letter-spacing: 2px;">${otp}</p>
            <p>This OTP is valid for 5 minutes.</p>
        </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully to ' + email);
    res.status(200).json({ message: 'OTP sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ message: 'Failed to send OTP. Check server credentials.' });
  }
});

// 3. API Endpoint to verify OTP
app.post('/api/join/verify-otp', (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) {
    return res.status(400).json({ message: 'Email and OTP are required' });
  }

  const storedOtpData = otpStorage[email];

  if (!storedOtpData) {
    return res.status(400).json({ message: 'Invalid OTP or email. Please try again.' });
  }

  if (Date.now() > storedOtpData.timestamp) {
    delete otpStorage[email];
    return res.status(400).json({ message: 'OTP has expired. Please request a new one.' });
  }

  if (storedOtpData.otp === otp) {
    delete otpStorage[email];
    res.status(200).json({ message: 'Registration successful!' });
  } else {
    res.status(400).json({ message: 'Invalid OTP. Please try again.' });
  }
});


// Mock Login Endpoint for /login page
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    console.log(`Login attempt for email: ${email}`);

    // In a real app, you would validate credentials against a database
    if (password.length >= 6) {
        res.status(200).json({ message: "Login successful!" });
    } else {
        res.status(400).json({ message: "Invalid credentials" });
    }
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


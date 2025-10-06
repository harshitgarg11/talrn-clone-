require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(cors()); 
app.use(express.json());

const PORT = process.env.PORT || 5001;

// In-memory storage for OTPs. In a real app, use a database like Redis.
const otpStorage = {};

// 1. Nodemailer Transporter Setup using Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASS,
  },
});

// -- Join/Vendor Registration Endpoints --

app.post('/api/join/send-otp', async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStorage[email] = { otp, timestamp: Date.now() + 300000 }; // 5-minute expiry

  console.log(`Generated registration OTP for ${email}: ${otp}`);

  const mailOptions = {
    from: `"Talrn Clone" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: 'Your One-Time Password (OTP) for Talrn Registration',
    html: `<p>Your One-Time Password (OTP) is: <strong>${otp}</strong></p>`,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'OTP sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ message: 'Failed to send OTP' });
  }
});

app.post('/api/join/verify-otp', (req, res) => {
  const { email, otp } = req.body;
  const storedOtpData = otpStorage[email];

  if (!storedOtpData || storedOtpData.otp !== otp || Date.now() > storedOtpData.timestamp) {
    return res.status(400).json({ message: 'Invalid or expired OTP.' });
  }

  delete otpStorage[email];
  res.status(200).json({ message: 'Registration successful!' });
});


// -- Mock Login Endpoint --

app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    // This is a mock validation. In a real app, you would check this against a database.
    if (email && password && password.length >= 6) {
        console.log(`Successful login for ${email}`);
        res.status(200).json({ message: "Login Successful" });
    } else {
        console.log(`Failed login for ${email}`);
        res.status(401).json({ message: "Invalid email or password" });
    }
});


// -- New Forgot Password Endpoints --

app.post('/api/login/forgot-password', async (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({ message: 'Email is required' });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStorage[email] = { otp, timestamp: Date.now() + 300000 }; // 5-minute expiry

    console.log(`Generated password reset OTP for ${email}: ${otp}`);

    const mailOptions = {
        from: `"Talrn Clone" <${process.env.GMAIL_USER}>`,
        to: email,
        subject: 'Your Password Reset Code',
        html: `<p>Your password reset code is: <strong>${otp}</strong></p>`,
    };

    try {
        await transporter.sendMail(mailOptions);
        res.status(200).json({ message: 'Password reset code sent successfully' });
    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ message: 'Failed to send reset code' });
    }
});

app.post('/api/login/verify-otp', (req, res) => {
    const { email, otp } = req.body;
    const storedOtpData = otpStorage[email];

    if (!storedOtpData || storedOtpData.otp !== otp || Date.now() > storedOtpData.timestamp) {
        return res.status(400).json({ message: 'Invalid or expired OTP.' });
    }

    // Don't delete the OTP yet, we need it for the final reset step
    res.status(200).json({ message: 'OTP verified successfully.' });
});

app.post('/api/login/reset-password', (req, res) => {
    const { email, password } = req.body;
    
    // In a real application, you would also verify the OTP again here
    // or use a temporary token, but for this mock, we'll assume it's fine.
    
    if (!email || !password || password.length < 6) {
        return res.status(400).json({ message: 'Invalid data for password reset.' });
    }

    console.log(`Password for ${email} has been reset.`);
    delete otpStorage[email]; // Clean up OTP after use

    res.status(200).json({ message: 'Password reset successfully!' });
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


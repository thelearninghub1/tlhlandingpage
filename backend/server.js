// server.js
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const path = require('path')

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Zoho Mail Transporter Configuration
const transporter = nodemailer.createTransport({
  host: 'smtp.zoho.com',
  port: 465,
  secure: true, // Use SSL
  auth: {
    user: 'support@thelearninghubedu.com',
    pass: 'TlhTlh1212##',
  },
  tls: {
    rejectUnauthorized: false,
  },
});

// Verify transporter connection
transporter.verify((error, success) => {
  if (error) {
    console.error('Error connecting to Zoho Mail:', error);
  } else {
    console.log('✅ Zoho Mail server is ready to send emails');
  }
});

// API endpoint for sending emails
app.post('/api/send-email', async (req, res) => {
  const { name, phone, city, grade, program } = req.body;

  // Validate required fields
  if (!name || !phone || !city || !grade) {
    return res.status(400).json({
      success: false,
      message: 'Please fill in all required fields',
    });
  }

  // Email content
  const mailOptions = {
    from: 'support@thelearninghubedu.com',
    to: 'support@thelearninghubedu.com',
    subject: `New Admission Inquiry - ${name}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { 
            background: linear-gradient(135deg, #0a1628 0%, #1a2d5c 100%); 
            color: #fbbf24; 
            padding: 30px 20px; 
            text-align: center; 
            border-radius: 10px 10px 0 0;
          }
          .header h2 { margin: 0; font-size: 24px; }
          .header p { margin: 5px 0 0; color: #fbbf24; opacity: 0.8; font-size: 14px; }
          .content { 
            padding: 30px 20px; 
            background: #f8faff; 
            border-left: 1px solid #e5e7eb;
            border-right: 1px solid #e5e7eb;
          }
          .field { 
            margin-bottom: 15px; 
            padding: 12px 15px;
            background: white;
            border-radius: 8px;
            border: 1px solid #e5e7eb;
          }
          .label { 
            font-weight: 700; 
            color: #0a1628; 
            display: block;
            font-size: 14px;
            margin-bottom: 3px;
          }
          .value { 
            color: #4b5563;
            font-size: 16px;
            display: block;
          }
          .badge {
            display: inline-block;
            background: #fbbf24;
            color: #0a1628;
            padding: 2px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
          }
          .footer { 
            background: #0a1628; 
            color: #9ca3af; 
            padding: 20px; 
            text-align: center; 
            border-radius: 0 0 10px 10px;
            font-size: 14px;
          }
          .footer a { color: #fbbf24; text-decoration: none; }
          .divider { 
            border: none;
            border-top: 2px dashed #e5e7eb;
            margin: 20px 0;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>🏫 The Learning Hub</h2>
            <p>New Admission Inquiry Received</p>
          </div>
          <div class="content">
            <div style="text-align: center; margin-bottom: 20px;">
              <span class="badge">📋 New Lead</span>
              <span class="badge" style="background: #10b981; color: white;">${new Date().toLocaleDateString()}</span>
            </div>
            
            <div class="field">
              <span class="label">👤 Full Name</span>
              <span class="value">${name}</span>
            </div>
            
            <div class="field">
              <span class="label">📱 Phone / WhatsApp</span>
              <span class="value"><a href="tel:${phone}" style="color: #0a1628; text-decoration: none;">${phone}</a></span>
            </div>
            
            <div class="field">
              <span class="label">📍 City</span>
              <span class="value">${city}</span>
            </div>
            
            <div class="field">
              <span class="label">🎓 Child's Grade / Age</span>
              <span class="value">${grade}</span>
            </div>
            
            <div class="field">
              <span class="label">📖 Program Interest</span>
              <span class="value">${program}</span>
            </div>
            
            <hr class="divider" />
            
            <div style="background: #fef3c7; padding: 15px; border-radius: 8px; border-left: 4px solid #fbbf24;">
              <p style="margin: 0; font-size: 14px; color: #92400e;">
                <strong>📌 Action Required:</strong> Please contact this prospect within 24 hours.
              </p>
            </div>
            
            <p style="color: #6b7280; font-size: 13px; margin-top: 20px; text-align: center;">
              This inquiry was submitted from The Learning Hub landing page.
            </p>
          </div>
          <div class="footer">
            <p style="margin: 0;">
              The Learning Hub • Accredited Online School • <a href="https://thelearninghubedu.com" style="color: #fbbf24;">www.thelearninghubedu.com</a>
            </p>
            <p style="margin: 5px 0 0; font-size: 12px; opacity: 0.7;">
              From Pre-Nursery to A Levels • Cambridge & Edexcel Curriculum
            </p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
      New Admission Inquiry
      -------------------------
      
      Name: ${name}
      Phone: ${phone}
      City: ${city}
      Grade: ${grade}
      Program: ${program}
      
      -------------------------
      This inquiry was submitted from The Learning Hub landing page.
      Please contact this prospect within 24 hours.
      
      The Learning Hub
      Accredited Online School
      www.thelearninghubedu.com
    `,
    replyTo: 'support@thelearninghubedu.com',
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', info.messageId);
    
    res.status(200).json({
      success: true,
      message: 'Email sent successfully!',
      messageId: info.messageId,
    });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send email',
      error: error.message,
    });
  }
});



       // Frontend Connect to Backend

  app.use(express.static(path.join(__dirname, "../frontend/dist")));

app.get("*",(req,res)=>{
    res.sendFile(path.resolve(__dirname, "../frontend/dist/index.html"));
})
   




// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📧 Zoho Mail configured for: support@thelearninghubedu.com`);
  console.log(`🌐 Health check: http://localhost:${PORT}/api/health`);
});
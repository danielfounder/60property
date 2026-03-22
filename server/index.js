import express from 'express'
import cors from 'cors'
import nodemailer from 'nodemailer'
import dotenv from 'dotenv'
import rateLimit from 'express-rate-limit'
import pino from 'pino';
import logkit from 'logkitx';

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// Rate limiting to prevent spam
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
})

// Email transporter configuration
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
})

// Create the main logger instance
export const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport: process.env.NODE_ENV === 'development' ? {
    options: {
      colorize: true,
      translateTime: 'SYS:standard',
      ignore: 'pid,hostname,module',
      messageFormat: '{module} - {msg}',
      singleLine: true
    }
  } : undefined
}, process.stderr);

// Configure pino-debugger
logkit(logger, {
  auto: true,
  map: {
    'app:server': 'info',
    'app:auth': 'debug',
    'app:error': 'error',
    'app:request': 'debug',
    'app:response': 'debug',
    'express:router': 'debug',
    'mongoose:*': 'debug',
    '*': 'trace'
  },
  levels: ['trace', 'error', 'warn', 'fatal', 'debug', 'info'],
  format: 'logfmt'
});

// Verify email configuration on startup
transporter.verify((error, success) => {
  if (error) {
    console.error('Email configuration error:', error)
  } else {
    console.log('Email server is ready to send messages')
  }
})

// Contact form endpoint
app.post('/api/contact', limiter, async (req, res) => {
  try {
    const { name, type, allocation, funding, objective, geographic, message } = req.body

    // Validation
    if (!name || !type || !allocation || !funding || !objective) {
      return res.status(400).json({ 
        error: 'Missing required fields' 
      })
    }

    // Get client IP for logging
    const clientIP = req.headers['x-forwarded-for'] || req.socket.remoteAddress

    // Format email content
    const emailContent = `
New Introduction Request - 60 Property Ltd

═══════════════════════════════════════════════════════

CONTACT DETAILS
Name: ${name}
Type: ${formatLabel(type)}

INVESTMENT PROFILE
Capital Allocation: ${formatLabel(allocation)}
Funding Position: ${formatLabel(funding)}
Primary Objective: ${formatLabel(objective)}
${geographic ? `Geographic Interest: ${geographic}` : ''}

MESSAGE
${message || 'No additional message provided'}

═══════════════════════════════════════════════════════

SUBMISSION DETAILS
Date: ${new Date().toLocaleString('en-GB', { 
  dateStyle: 'full', 
  timeStyle: 'long',
  timeZone: 'Europe/London' 
})}
IP Address: ${clientIP}

═══════════════════════════════════════════════════════
    `.trim()

    // Email options
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO || 'enquires@60property.co.uk',
      subject: `New Introduction: ${name} - ${formatLabel(allocation)}`,
      text: emailContent,
      replyTo: name.includes('@') ? name : undefined
    }

    // Send email
    await transporter.sendMail(mailOptions)

    // Log successful submission (in production, use proper logging)
    console.log(`[${new Date().toISOString()}] Contact form submitted by ${name} from ${clientIP}`)

    res.status(200).json({ 
      success: true,
      message: 'Introduction submitted successfully' 
    })

  } catch (error) {
    console.error('Error processing contact form:', error)
    res.status(500).json({ 
      error: 'Failed to submit introduction. Please try again later.' 
    })
  }
})

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    status: 'ok',
    timestamp: new Date().toISOString()
  })
})

// Helper function to format labels
function formatLabel(value) {
  return value
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

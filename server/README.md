# 60 Property Ltd - Backend Server

Simple Express server for handling contact form submissions.

## Setup

1. Install dependencies:
```bash
cd server
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Configure email settings in `.env`:

### Option 1: Gmail (Recommended for testing)
- Set `EMAIL_SERVICE=gmail`
- Use your Gmail address for `EMAIL_USER`
- Generate an App Password at https://myaccount.google.com/apppasswords
- Use the App Password for `EMAIL_PASSWORD`

### Option 2: Custom SMTP
- Configure `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASSWORD`

### Option 3: SendGrid (Production recommended)
- Sign up at https://sendgrid.com
- Get API key and configure nodemailer with SendGrid

## Running

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Server runs on `http://localhost:3001` by default.

## API Endpoints

### POST /api/contact
Submit contact form data.

**Request body:**
```json
{
  "name": "John Smith",
  "type": "private-investor",
  "allocation": "150k-250k",
  "funding": "capital-available",
  "objective": "long-term-income",
  "geographic": "Chester",
  "message": "Interested in structured acquisitions"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Introduction submitted successfully"
}
```

### GET /api/health
Health check endpoint.

## Security Features

- Rate limiting (5 requests per 15 minutes per IP)
- CORS enabled
- Input validation
- IP address logging
- Environment variable configuration

## Production Deployment

For production, consider:
1. Using a dedicated email service (SendGrid, AWS SES, Mailgun)
2. Implementing proper logging (Winston, Pino)
3. Adding request validation middleware (express-validator)
4. Setting up monitoring and alerts
5. Using a process manager (PM2)
6. Configuring HTTPS
7. Adding database for form submissions backup

## Alternative: Serverless Options

If you prefer not to manage a backend server:

1. **Formspree** (easiest): https://formspree.io
2. **Netlify Forms**: Built-in if hosting on Netlify
3. **AWS Lambda + API Gateway**: Serverless function
4. **Vercel Serverless Functions**: If hosting on Vercel

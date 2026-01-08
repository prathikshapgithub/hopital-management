# Email Integration Support System

This document explains the email integration system implemented for the university ERP support tickets.

## 🚀 Features Implemented

### 1. **Support Ticket System**
- Create support tickets through web interface
- Email-based ticket creation and updates
- Automatic ticket ID generation
- Priority and category classification
- Status tracking (Open, In Progress, Resolved, Closed)

### 2. **Email Integration**
- **Incoming Emails**: Convert emails to support tickets
- **Outgoing Emails**: Send automatic responses and updates
- **Email Threading**: Track all email communications
- **Auto-Response**: Send confirmation emails with ticket IDs

### 3. **Admin Dashboard**
- View all support tickets
- Filter by status, priority, and category
- Update ticket status
- Send replies via email
- View ticket statistics

## 📋 Setup Instructions

### Backend Setup

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Email Configuration**
   
   Create a `.env` file in the backend directory:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   ```

   **For Gmail:**
   - Enable 2-factor authentication
   - Generate an App Password
   - Use the App Password in SMTP_PASS

3. **Start the Server**
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start the Frontend**
   ```bash
   npm start
   ```

## 🔧 How It Works

### Email Flow

1. **User sends email to support@yourcollege.com**
   ```
   To: support@yourcollege.com
   Subject: My ID card is not working
   Body: Hi, my student ID card is not working at the library gate.
   ```

2. **System automatically:**
   - Converts email to support ticket
   - Generates ticket ID (e.g., TKT-2024-1234)
   - Sends auto-response email

3. **Auto-response email:**
   ```
   Subject: Ticket Confirmation - TKT-2024-1234
   Body: We've received your ticket. Ticket ID: TKT-2024-1234
   ```

4. **Staff can reply from dashboard:**
   - Update ticket status
   - Send email replies
   - Add internal notes

5. **User receives reply via email**

### Web Interface Flow

1. **Student creates ticket via web form**
2. **System creates ticket and sends confirmation email**
3. **Admin views ticket in dashboard**
4. **Admin can update status and send replies**
5. **Student receives email updates**

## 📁 File Structure

```
backend/
├── models/
│   └── SupportTicket.js          # Support ticket model
├── controllers/
│   └── SupportTicketController.js # Ticket operations
├── routes/
│   └── supportTicketRoutes.js    # API routes
├── utils/
│   └── emailService.js           # Email functionality
└── index.js                      # Main server file

frontend/
├── src/
│   ├── apis/
│   │   └── supportApi.js         # API calls
│   └── components/
│       ├── StudentHelpAndSupport.js      # Student support page
│       └── Admin/
│           └── SupportTicketDashboard.js # Admin dashboard
```

## 🔌 API Endpoints

### Support Tickets
- `POST /api/support-tickets` - Create ticket
- `GET /api/support-tickets` - Get all tickets (admin)
- `GET /api/support-tickets/user/:email` - Get user tickets
- `GET /api/support-tickets/:ticketId` - Get single ticket
- `PUT /api/support-tickets/:ticketId/status` - Update status
- `POST /api/support-tickets/:ticketId/notes` - Add note
- `PUT /api/support-tickets/:ticketId/close` - Close ticket
- `GET /api/support-tickets/stats/overview` - Get statistics

### Email Webhook
- `POST /api/support-tickets/webhook/email` - Process incoming emails

## 📧 Email Integration Options

### Option 1: Manual Email Processing
- Set up email forwarding to your application
- Use the webhook endpoint to process emails

### Option 2: IMAP Integration
- Configure IMAP to read from support inbox
- Automatically process incoming emails

### Option 3: Third-party Services
- **Mailgun**: Use their inbound parse webhook
- **SendGrid**: Use their inbound parse webhook
- **Postmark**: Use their inbound webhook

## 🛠️ Configuration Examples

### Gmail SMTP Configuration
```javascript
const emailConfig = {
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: 'support@yourcollege.com',
    pass: 'your-app-password'
  }
};
```

### Mailgun Inbound Parse
```javascript
// In your webhook endpoint
app.post('/api/support-tickets/webhook/email', (req, res) => {
  const emailData = {
    from: req.body.sender,
    subject: req.body.subject,
    body: req.body['body-plain'],
    messageId: req.body['message-id']
  };
  
  processIncomingEmail(emailData);
  res.sendStatus(200);
});
```

## 🧪 Testing

### Test Email Integration
1. Send an email to support@yourcollege.com
2. Check if ticket is created in database
3. Verify auto-response email is sent
4. Test admin dashboard functionality

### Test Web Interface
1. Create ticket via student interface
2. Check admin dashboard for new ticket
3. Update ticket status
4. Verify email notifications

## 🔒 Security Considerations

1. **Email Authentication**: Use OAuth2 or App Passwords
2. **Webhook Security**: Validate webhook signatures
3. **Rate Limiting**: Implement rate limiting on API endpoints
4. **Input Validation**: Validate all email inputs
5. **Environment Variables**: Store sensitive data in .env files

## 🚨 Troubleshooting

### Common Issues

1. **Email not sending**
   - Check SMTP credentials
   - Verify firewall settings
   - Check email provider settings

2. **Webhook not receiving emails**
   - Verify webhook URL is accessible
   - Check webhook authentication
   - Test with webhook testing tools

3. **Tickets not creating**
   - Check database connection
   - Verify API endpoints
   - Check server logs

### Debug Commands

```bash
# Test email configuration
node -e "
const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: { user: 'your-email@gmail.com', pass: 'your-app-password' }
});
transporter.verify().then(console.log).catch(console.error);
"

# Test API endpoint
curl -X POST http://localhost:5173/api/support-tickets \
  -H "Content-Type: application/json" \
  -d '{"subject":"Test","description":"Test ticket","userEmail":"test@example.com","userName":"Test User","userType":"student"}'
```

## 📞 Support

For issues with this email integration system:
1. Check the troubleshooting section
2. Review server logs
3. Test individual components
4. Contact the development team

---

**Note**: This system is designed to be scalable and can be extended with additional features like:
- Email templates customization
- Advanced filtering and search
- SLA tracking and alerts
- Integration with other systems
- Multi-language support 
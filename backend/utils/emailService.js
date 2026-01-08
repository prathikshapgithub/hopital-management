import nodemailer from 'nodemailer';
import SupportTicket from '../models/SupportTicket.js';

// Email configuration
const emailConfig = {
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER || 'support@yourcollege.com',
    pass: process.env.SMTP_PASS || 'your-app-password'
  }
};

// Create transporter
const transporter = nodemailer.createTransport(emailConfig);

// Email templates
const emailTemplates = {
  ticketConfirmation: (ticketId, subject) => ({
    subject: `Ticket Confirmation - ${ticketId}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #28a745;">Support Ticket Received</h2>
        <p>We've received your support ticket and it has been assigned a ticket ID.</p>
        
        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
          <h3>Ticket Details:</h3>
          <p><strong>Ticket ID:</strong> ${ticketId}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Status:</strong> Open</p>
        </div>
        
        <p>Our support team will review your request and respond within 24 hours.</p>
        
        <p>If you have any additional information to add, please reply to this email with your ticket ID in the subject line.</p>
        
        <hr style="margin: 30px 0;">
        <p style="color: #6c757d; font-size: 12px;">
          This is an automated response. Please do not reply to this email.
        </p>
      </div>
    `
  }),

  ticketUpdate: (ticketId, status, message) => ({
    subject: `Ticket Update - ${ticketId}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #007bff;">Support Ticket Update</h2>
        
        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
          <h3>Ticket Details:</h3>
          <p><strong>Ticket ID:</strong> ${ticketId}</p>
          <p><strong>Status:</strong> ${status}</p>
        </div>
        
        <div style="background-color: #e7f3ff; padding: 20px; border-radius: 5px; margin: 20px 0;">
          <h3>Update Message:</h3>
          <p>${message}</p>
        </div>
        
        <p>If you have any questions, please reply to this email with your ticket ID in the subject line.</p>
        
        <hr style="margin: 30px 0;">
        <p style="color: #6c757d; font-size: 12px;">
          This is an automated response. Please do not reply to this email.
        </p>
      </div>
    `
  }),

  ticketResolution: (ticketId, resolution) => ({
    subject: `Ticket Resolved - ${ticketId}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #28a745;">Support Ticket Resolved</h2>
        
        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
          <h3>Ticket Details:</h3>
          <p><strong>Ticket ID:</strong> ${ticketId}</p>
          <p><strong>Status:</strong> Resolved</p>
        </div>
        
        <div style="background-color: #d4edda; padding: 20px; border-radius: 5px; margin: 20px 0;">
          <h3>Resolution:</h3>
          <p>${resolution}</p>
        </div>
        
        <p>Your ticket has been resolved. If you have any further questions, please create a new support ticket.</p>
        
        <hr style="margin: 30px 0;">
        <p style="color: #6c757d; font-size: 12px;">
          This is an automated response. Please do not reply to this email.
        </p>
      </div>
    `
  })
};

// Send email function
export const sendEmail = async (to, template, data) => {
  try {
    const emailContent = emailTemplates[template](...data);
    
    const mailOptions = {
      from: emailConfig.auth.user,
      to: to,
      subject: emailContent.subject,
      html: emailContent.html
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', info.messageId);
    return info;
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

// Send ticket confirmation email
export const sendTicketConfirmation = async (ticket) => {
  try {
    await sendEmail(
      ticket.user.email,
      'ticketConfirmation',
      [ticket.ticketId, ticket.subject]
    );
    
    // Add confirmation email to ticket thread
    ticket.emailThread.push({
      messageId: `confirmation-${Date.now()}`,
      from: emailConfig.auth.user,
      to: ticket.user.email,
      subject: `Ticket Confirmation - ${ticket.ticketId}`,
      body: `We've received your ticket. Ticket ID: ${ticket.ticketId}`,
      isIncoming: false,
      timestamp: new Date()
    });
    
    await ticket.save();
  } catch (error) {
    console.error('Error sending ticket confirmation:', error);
  }
};

// Send ticket update email
export const sendTicketUpdate = async (ticket, status, message) => {
  try {
    await sendEmail(
      ticket.user.email,
      'ticketUpdate',
      [ticket.ticketId, status, message]
    );
    
    // Add update email to ticket thread
    ticket.emailThread.push({
      messageId: `update-${Date.now()}`,
      from: emailConfig.auth.user,
      to: ticket.user.email,
      subject: `Ticket Update - ${ticket.ticketId}`,
      body: message,
      isIncoming: false,
      timestamp: new Date()
    });
    
    await ticket.save();
  } catch (error) {
    console.error('Error sending ticket update:', error);
  }
};

// Send ticket resolution email
export const sendTicketResolution = async (ticket, resolution) => {
  try {
    await sendEmail(
      ticket.user.email,
      'ticketResolution',
      [ticket.ticketId, resolution]
    );
    
    // Add resolution email to ticket thread
    ticket.emailThread.push({
      messageId: `resolution-${Date.now()}`,
      from: emailConfig.auth.user,
      to: ticket.user.email,
      subject: `Ticket Resolved - ${ticket.ticketId}`,
      body: resolution,
      isIncoming: false,
      timestamp: new Date()
    });
    
    await ticket.save();
  } catch (error) {
    console.error('Error sending ticket resolution:', error);
  }
};

// Process incoming email and create/update ticket
export const processIncomingEmail = async (emailData) => {
  try {
    const { from, subject, body, messageId } = emailData;
    
    // Extract ticket ID from subject if it's a reply
    const ticketIdMatch = subject.match(/TKT-\d{4}-\d{4}/);
    
    if (ticketIdMatch) {
      // This is a reply to an existing ticket
      const ticketId = ticketIdMatch[0];
      const ticket = await SupportTicket.findOne({ ticketId });
      
      if (ticket) {
        // Add email to thread
        ticket.emailThread.push({
          messageId,
          from,
          to: emailConfig.auth.user,
          subject,
          body,
          isIncoming: true,
          timestamp: new Date()
        });
        
        // Update ticket status if it was closed
        if (ticket.status === 'Closed') {
          ticket.status = 'Open';
        }
        
        ticket.updatedAt = new Date();
        await ticket.save();
        
        return { success: true, action: 'updated', ticketId };
      }
    } else {
      // This is a new ticket
      const ticket = new SupportTicket({
        subject,
        description: body,
        user: {
          email: from,
          name: from.split('@')[0], // Extract name from email
          model: 'Student' // Default to Student, can be updated later
        },
        emailThread: [{
          messageId,
          from,
          to: emailConfig.auth.user,
          subject,
          body,
          isIncoming: true,
          timestamp: new Date()
        }]
      });
      
      await ticket.save();
      
      // Send confirmation email
      await sendTicketConfirmation(ticket);
      
      return { success: true, action: 'created', ticketId: ticket.ticketId };
    }
    
    return { success: false, error: 'Unable to process email' };
  } catch (error) {
    console.error('Error processing incoming email:', error);
    return { success: false, error: error.message };
  }
};

// Verify email configuration
export const verifyEmailConfig = async () => {
  try {
    await transporter.verify();
    console.log('Email configuration is valid');
    return true;
  } catch (error) {
    console.error('Email configuration error:', error);
    return false;
  }
}; 
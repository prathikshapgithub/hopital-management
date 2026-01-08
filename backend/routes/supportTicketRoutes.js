import express from 'express';
import {
  createTicket,
  getAllTickets,
  getTicketsByUser,
  getTicketById,
  updateTicketStatus,
  addTicketNote,
  processEmailWebhook,
  getTicketStats,
  closeTicket
} from '../controllers/SupportTicketController.js';

const router = express.Router();

// Create a new support ticket
router.post('/', createTicket);

// Get all tickets (admin dashboard)
router.get('/', getAllTickets);

// Get tickets by user email
router.get('/user/:email', getTicketsByUser);

// Get single ticket by ID
router.get('/:ticketId', getTicketById);

// Update ticket status
router.put('/:ticketId/status', updateTicketStatus);

// Add note to ticket
router.post('/:ticketId/notes', addTicketNote);

// Close ticket
router.put('/:ticketId/close', closeTicket);

// Email webhook for incoming emails
router.post('/webhook/email', processEmailWebhook);

// Get ticket statistics
router.get('/stats/overview', getTicketStats);

export default router; 
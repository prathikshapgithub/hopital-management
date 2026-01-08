import SupportTicket from '../models/SupportTicket.js';
import Student from '../models/Student.js';
import Admin from '../models/Admin.js';
import CollegeFaculty from '../models/collegeManagement/Faculty.js';
import { 
  sendTicketConfirmation, 
  sendTicketUpdate, 
  sendTicketResolution,
  processIncomingEmail 
} from '../utils/emailService.js';

// Create a new support ticket
export const createTicket = async (req, res) => {
  try {
    const { subject, description, category, priority, userEmail, userName, userType } = req.body;

    // Validate required fields
    if (!subject || !description || !userEmail) {
      return res.status(400).json({ error: 'Subject, description, and user email are required' });
    }

    // Find user based on email and type (optional - for email-based tickets)
    let user = null;
    let userModel = 'Student'; // Default

    if (userType === 'admin') {
      user = await Admin.findOne({ email: userEmail });
      userModel = 'Admin';
    } else if (userType === 'faculty') {
      user = await CollegeFaculty.findOne({ email: userEmail });
      userModel = 'CollegeFaculty';
    } else {
      user = await Student.findOne({ email: userEmail });
      userModel = 'Student';
    }

    // If user not found in database, create ticket with provided information
    // This allows email-based ticket creation without requiring user to exist in system
    const ticketData = {
      subject,
      description,
      category: category || 'General',
      priority: priority || 'Medium',
      user: {
        id: user?._id || null, // Can be null for email-based tickets
        model: userModel,
        name: userName || user?.name || userEmail.split('@')[0],
        email: userEmail,
        rollNumber: user?.rollNumber || user?.studentId || null,
        department: user?.department || user?.department?.name || null
      }
    };

    const ticket = new SupportTicket(ticketData);
    await ticket.save();

    // Send confirmation email
    await sendTicketConfirmation(ticket);

    res.status(201).json({
      message: 'Support ticket created successfully',
      ticket: {
        ticketId: ticket.ticketId,
        subject: ticket.subject,
        status: ticket.status,
        priority: ticket.priority,
        category: ticket.category,
        createdAt: ticket.createdAt
      }
    });
  } catch (error) {
    console.error('Error creating ticket:', error);
    res.status(500).json({ error: 'Failed to create support ticket' });
  }
};

// Get all tickets (for admin dashboard)
export const getAllTickets = async (req, res) => {
  try {
    const { status, priority, category, assignedTo, page = 1, limit = 10 } = req.query;
    
    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (category) filter.category = category;
    if (assignedTo) filter.assignedTo = assignedTo;

    const skip = (page - 1) * limit;
    
    const tickets = await SupportTicket.find(filter)
      .populate('assignedTo', 'name email')
      .populate('resolvedBy', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await SupportTicket.countDocuments(filter);

    res.json({
      tickets,
      pagination: {
        current: parseInt(page),
        total: Math.ceil(total / limit),
        totalTickets: total
      }
    });
  } catch (error) {
    console.error('Error fetching tickets:', error);
    res.status(500).json({ error: 'Failed to fetch tickets' });
  }
};

// Get tickets by user email
export const getTicketsByUser = async (req, res) => {
  try {
    const { email } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const skip = (page - 1) * limit;
    
    const tickets = await SupportTicket.find({ 'user.email': email })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await SupportTicket.countDocuments({ 'user.email': email });

    res.json({
      tickets,
      pagination: {
        current: parseInt(page),
        total: Math.ceil(total / limit),
        totalTickets: total
      }
    });
  } catch (error) {
    console.error('Error fetching user tickets:', error);
    res.status(500).json({ error: 'Failed to fetch user tickets' });
  }
};

// Get single ticket by ID
export const getTicketById = async (req, res) => {
  try {
    const { ticketId } = req.params;
    
    const ticket = await SupportTicket.findOne({ ticketId })
      .populate('assignedTo', 'name email')
      .populate('resolvedBy', 'name email')
      .populate('notes.addedBy', 'name email');

    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    res.json(ticket);
  } catch (error) {
    console.error('Error fetching ticket:', error);
    res.status(500).json({ error: 'Failed to fetch ticket' });
  }
};

// Update ticket status and send email
export const updateTicketStatus = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const { status, message, assignedTo, resolution } = req.body;

    const ticket = await SupportTicket.findOne({ ticketId });
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    // Update ticket
    if (status) ticket.status = status;
    if (assignedTo) {
      ticket.assignedTo = assignedTo;
      ticket.assignedAt = new Date();
    }
    if (resolution) ticket.resolution = resolution;

    // Set resolution time if status is resolved
    if (status === 'Resolved') {
      ticket.resolvedAt = new Date();
      ticket.resolvedBy = req.user?.id; // Assuming user is authenticated
    }

    // Set first response time if this is the first update
    if (!ticket.firstResponseTime && status !== 'Open') {
      ticket.firstResponseTime = new Date();
    }

    await ticket.save();

    // Send email update
    if (message) {
      await sendTicketUpdate(ticket, status || ticket.status, message);
    }

    // Send resolution email if status is resolved
    if (status === 'Resolved' && resolution) {
      await sendTicketResolution(ticket, resolution);
    }

    res.json({
      message: 'Ticket updated successfully',
      ticket: {
        ticketId: ticket.ticketId,
        status: ticket.status,
        assignedTo: ticket.assignedTo,
        updatedAt: ticket.updatedAt
      }
    });
  } catch (error) {
    console.error('Error updating ticket:', error);
    res.status(500).json({ error: 'Failed to update ticket' });
  }
};

// Add note to ticket
export const addTicketNote = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ error: 'Note content is required' });
    }

    const ticket = await SupportTicket.findOne({ ticketId });
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    ticket.notes.push({
      content,
      addedBy: req.user?.id, // Assuming user is authenticated
      addedAt: new Date()
    });

    await ticket.save();

    res.json({
      message: 'Note added successfully',
      note: ticket.notes[ticket.notes.length - 1]
    });
  } catch (error) {
    console.error('Error adding note:', error);
    res.status(500).json({ error: 'Failed to add note' });
  }
};

// Process incoming email webhook
export const processEmailWebhook = async (req, res) => {
  try {
    const emailData = req.body;
    
    // Validate email data
    if (!emailData.from || !emailData.subject || !emailData.body) {
      return res.status(400).json({ error: 'Invalid email data' });
    }

    const result = await processIncomingEmail(emailData);
    
    if (result.success) {
      res.json({
        message: `Email processed successfully. Ticket ${result.action}.`,
        ticketId: result.ticketId
      });
    } else {
      res.status(400).json({ error: result.error });
    }
  } catch (error) {
    console.error('Error processing email webhook:', error);
    res.status(500).json({ error: 'Failed to process email' });
  }
};

// Get ticket statistics
export const getTicketStats = async (req, res) => {
  try {
    const stats = await SupportTicket.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const priorityStats = await SupportTicket.aggregate([
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 }
        }
      }
    ]);

    const categoryStats = await SupportTicket.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      }
    ]);

    const totalTickets = await SupportTicket.countDocuments();
    const openTickets = await SupportTicket.countDocuments({ status: 'Open' });
    const resolvedToday = await SupportTicket.countDocuments({
      status: 'Resolved',
      resolvedAt: {
        $gte: new Date(new Date().setHours(0, 0, 0, 0))
      }
    });

    res.json({
      statusStats: stats,
      priorityStats,
      categoryStats,
      summary: {
        total: totalTickets,
        open: openTickets,
        resolvedToday
      }
    });
  } catch (error) {
    console.error('Error fetching ticket stats:', error);
    res.status(500).json({ error: 'Failed to fetch ticket statistics' });
  }
};

// Close ticket
export const closeTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const { reason } = req.body;

    const ticket = await SupportTicket.findOne({ ticketId });
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    ticket.status = 'Closed';
    ticket.closedAt = new Date();
    
    if (reason) {
      ticket.notes.push({
        content: `Ticket closed: ${reason}`,
        addedBy: req.user?.id,
        addedAt: new Date()
      });
    }

    await ticket.save();

    // Send closure email
    await sendTicketUpdate(ticket, 'Closed', 'Your ticket has been closed. Thank you for contacting support.');

    res.json({
      message: 'Ticket closed successfully',
      ticketId: ticket.ticketId
    });
  } catch (error) {
    console.error('Error closing ticket:', error);
    res.status(500).json({ error: 'Failed to close ticket' });
  }
}; 
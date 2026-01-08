const BASE_URL = 'http://localhost:5173/api';

// Support Ticket API functions
export const supportApi = {
  // Create a new support ticket
  createTicket: async (ticketData) => {
    try {
      const response = await fetch(`${BASE_URL}/support-tickets`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(ticketData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to create ticket');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error creating ticket:', error);
      throw error;
    }
  },

  // Get all tickets (for admin dashboard)
  getAllTickets: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const url = queryParams ? `${BASE_URL}/support-tickets?${queryParams}` : `${BASE_URL}/support-tickets`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('Failed to fetch tickets');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching tickets:', error);
      throw error;
    }
  },

  // Get tickets by user email
  getTicketsByUser: async (email, page = 1, limit = 10) => {
    try {
      const response = await fetch(`${BASE_URL}/support-tickets/user/${email}?page=${page}&limit=${limit}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch user tickets');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching user tickets:', error);
      throw error;
    }
  },

  // Get single ticket by ID
  getTicketById: async (ticketId) => {
    try {
      const response = await fetch(`${BASE_URL}/support-tickets/${ticketId}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch ticket');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching ticket:', error);
      throw error;
    }
  },

  // Update ticket status
  updateTicketStatus: async (ticketId, updateData) => {
    try {
      const response = await fetch(`${BASE_URL}/support-tickets/${ticketId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update ticket');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error updating ticket:', error);
      throw error;
    }
  },

  // Add note to ticket
  addTicketNote: async (ticketId, noteContent) => {
    try {
      const response = await fetch(`${BASE_URL}/support-tickets/${ticketId}/notes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content: noteContent }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to add note');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error adding note:', error);
      throw error;
    }
  },

  // Close ticket
  closeTicket: async (ticketId, reason) => {
    try {
      const response = await fetch(`${BASE_URL}/support-tickets/${ticketId}/close`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ reason }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to close ticket');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error closing ticket:', error);
      throw error;
    }
  },

  // Get ticket statistics
  getTicketStats: async () => {
    try {
      const response = await fetch(`${BASE_URL}/support-tickets/stats/overview`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch ticket statistics');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching ticket statistics:', error);
      throw error;
    }
  },

  // Send email support request
  sendEmailSupport: async (emailData) => {
    try {
      const response = await fetch(`${BASE_URL}/support-tickets/webhook/email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to send email support request');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error sending email support request:', error);
      throw error;
    }
  }
}; 
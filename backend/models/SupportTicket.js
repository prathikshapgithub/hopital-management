import mongoose from "mongoose";

const supportTicketSchema = new mongoose.Schema({
  // Ticket Information
  ticketId: {
    type: String,
    required: true,
    unique: true
  },
  subject: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Medium'
  },
  status: {
    type: String,
    enum: ['Open', 'In Progress', 'Resolved', 'Closed'],
    default: 'Open'
  },
  category: {
    type: String,
    enum: ['Technical', 'Academic', 'Administrative', 'Financial', 'Hostel', 'Library', 'General'],
    default: 'General'
  },

  // User Information
  user: {
    id: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: 'user.model'
    },
    model: {
      type: String,
      enum: ['Student', 'Admin', 'CollegeFaculty'],
      required: true
    },
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    rollNumber: String, // For students
    department: String
  },

  // Email Information
  emailThread: [{
    messageId: String,
    from: String,
    to: String,
    subject: String,
    body: String,
    timestamp: {
      type: Date,
      default: Date.now
    },
    isIncoming: {
      type: Boolean,
      default: true
    },
    attachments: [{
      filename: String,
      contentType: String,
      size: Number,
      url: String
    }]
  }],

  // Assignment and Resolution
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  },
  assignedAt: Date,
  resolvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  },
  resolvedAt: Date,
  resolution: String,

  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  closedAt: Date,

  // Additional Information
  tags: [String],
  notes: [{
    content: String,
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin'
    },
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],

  // SLA Tracking
  slaTarget: {
    type: Number, // hours
    default: 24
  },
  firstResponseTime: Date,
  resolutionTime: Date,

  // Escalation
  escalationLevel: {
    type: Number,
    default: 0
  },
  escalatedAt: Date,
  escalatedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  }
}, {
  timestamps: true
});

// Generate ticket ID before saving
supportTicketSchema.pre('save', function(next) {
  if (this.isNew) {
    const year = new Date().getFullYear();
    const randomNum = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    this.ticketId = `TKT-${year}-${randomNum}`;
  }
  this.updatedAt = new Date();
  next();
});

// Virtual for SLA status
supportTicketSchema.virtual('slaStatus').get(function() {
  if (this.status === 'Resolved' || this.status === 'Closed') {
    return 'Completed';
  }
  
  const now = new Date();
  const created = new Date(this.createdAt);
  const hoursSinceCreation = (now - created) / (1000 * 60 * 60);
  
  if (hoursSinceCreation > this.slaTarget) {
    return 'Overdue';
  } else if (hoursSinceCreation > this.slaTarget * 0.8) {
    return 'Warning';
  } else {
    return 'On Track';
  }
});

// Indexes for efficient queries
supportTicketSchema.index({ ticketId: 1 });
supportTicketSchema.index({ 'user.email': 1 });
supportTicketSchema.index({ status: 1 });
supportTicketSchema.index({ priority: 1 });
supportTicketSchema.index({ createdAt: 1 });
supportTicketSchema.index({ assignedTo: 1 });

export default mongoose.model('SupportTicket', supportTicketSchema); 
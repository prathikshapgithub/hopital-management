import mongoose from "mongoose";

const issueSchema = new mongoose.Schema({
  // Issue Key (e.g., PROJ-123)
  key: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  
  // Basic Information
  summary: {
    type: String,
    required: true,
    trim: true,
    maxlength: 255
  },
  description: {
    type: String,
    trim: true
  },
  
  // Issue Type
  issueType: {
    type: String,
    enum: ['Story', 'Task', 'Bug', 'Epic', 'Sub-task'],
    required: true
  },
  
  // Priority
  priority: {
    type: String,
    enum: ['Lowest', 'Low', 'Medium', 'High', 'Highest'],
    default: 'Medium'
  },
  
  // Status (workflow-based)
  status: {
    type: String,
    enum: ['To Do', 'In Progress', 'In Review', 'Testing', 'Resolved', 'Closed'],
    default: 'To Do'
  },
  
  // Resolution
  resolution: {
    type: String,
    enum: ['Fixed', 'Won\'t Fix', 'Duplicate', 'Incomplete', 'Cannot Reproduce', 'Done'],
    default: null
  },
  
  // Project Reference
  project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true
  },
  
  // Sprint Reference
  sprint: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Sprint'
  },
  
  // Epic Reference
  epic: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Epic'
  },
  
  // Parent Issue (for sub-tasks)
  parent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Issue'
  },
  
  // Sub-tasks
  subTasks: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Issue'
  }],
  
  // Assignee
  assignee: {
    type: mongoose.Schema.Types.ObjectId,
    refPath: 'assigneeModel'
  },
  assigneeModel: {
    type: String,
    enum: ['Student', 'Admin', 'CollegeFaculty'],
    default: 'Admin'
  },
  
  // Reporter
  reporter: {
    type: mongoose.Schema.Types.ObjectId,
    refPath: 'reporterModel',
    required: true
  },
  reporterModel: {
    type: String,
    enum: ['Student', 'Admin', 'CollegeFaculty'],
    default: 'Admin'
  },
  
  // Watchers
  watchers: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: 'watchers.userModel'
    },
    userModel: {
      type: String,
      enum: ['Student', 'Admin', 'CollegeFaculty'],
      default: 'Admin'
    },
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Labels
  labels: [{
    type: String,
    trim: true
  }],
  
  // Components
  components: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Component'
  }],
  
  // Versions
  affectsVersions: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Version'
  }],
  fixVersions: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Version'
  }],
  
  // Time Tracking
  timeTracking: {
    originalEstimate: {
      type: Number, // in seconds
      default: 0
    },
    timeSpent: {
      type: Number, // in seconds
      default: 0
    },
    remainingEstimate: {
      type: Number, // in seconds
      default: 0
    }
  },
  
  // Story Points (for agile)
  storyPoints: {
    type: Number,
    min: 0,
    max: 100
  },
  
  // Due Date
  dueDate: {
    type: Date
  },
  
  // Environment
  environment: {
    type: String,
    trim: true
  },
  
  // Comments
  comments: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment'
  }],
  
  // Attachments
  attachments: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Attachment'
  }],
  
  // Issue History
  history: [{
    field: {
      type: String,
      required: true
    },
    oldValue: String,
    newValue: String,
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: 'history.changedByModel'
    },
    changedByModel: {
      type: String,
      enum: ['Student', 'Admin', 'CollegeFaculty'],
      default: 'Admin'
    },
    changedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Links to other issues
  links: [{
    type: {
      type: String,
      enum: ['Blocks', 'Is blocked by', 'Relates to', 'Duplicates', 'Is duplicated by', 'Depends on', 'Is required by'],
      required: true
    },
    linkedIssue: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Issue',
      required: true
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: 'links.createdByModel'
    },
    createdByModel: {
      type: String,
      enum: ['Student', 'Admin', 'CollegeFaculty'],
      default: 'Admin'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Custom Fields (flexible schema)
  customFields: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  },
  
  // Security Level
  securityLevel: {
    type: String,
    enum: ['Public', 'Private', 'Confidential'],
    default: 'Public'
  },
  
  // Tags for categorization
  tags: [{
    type: String,
    trim: true
  }],
  
  // Issue Flags
  flags: {
    isEpic: {
      type: Boolean,
      default: false
    },
    isSubTask: {
      type: Boolean,
      default: false
    },
    isBlocked: {
      type: Boolean,
      default: false
    },
    isOverdue: {
      type: Boolean,
      default: false
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for issue URL
issueSchema.virtual('issueUrl').get(function() {
  return `/issues/${this.key}`;
});

// Virtual for time tracking display
issueSchema.virtual('timeTrackingDisplay').get(function() {
  const formatTime = (seconds) => {
    if (!seconds) return '0h';
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };
  
  return {
    originalEstimate: formatTime(this.timeTracking.originalEstimate),
    timeSpent: formatTime(this.timeTracking.timeSpent),
    remainingEstimate: formatTime(this.timeTracking.remainingEstimate)
  };
});

// Virtual for issue status color
issueSchema.virtual('statusColor').get(function() {
  const statusColors = {
    'To Do': 'gray',
    'In Progress': 'blue',
    'In Review': 'yellow',
    'Testing': 'orange',
    'Resolved': 'green',
    'Closed': 'purple'
  };
  return statusColors[this.status] || 'gray';
});

// Virtual for priority color
issueSchema.virtual('priorityColor').get(function() {
  const priorityColors = {
    'Lowest': 'gray',
    'Low': 'blue',
    'Medium': 'yellow',
    'High': 'orange',
    'Highest': 'red'
  };
  return priorityColors[this.priority] || 'gray';
});

// Indexes
issueSchema.index({ key: 1 });
issueSchema.index({ project: 1 });
issueSchema.index({ status: 1 });
issueSchema.index({ priority: 1 });
issueSchema.index({ assignee: 1 });
issueSchema.index({ reporter: 1 });
issueSchema.index({ sprint: 1 });
issueSchema.index({ epic: 1 });
issueSchema.index({ dueDate: 1 });
issueSchema.index({ createdAt: 1 });
issueSchema.index({ updatedAt: 1 });

// Pre-save middleware
issueSchema.pre('save', function(next) {
  // Update flags
  this.flags.isSubTask = !!this.parent;
  this.flags.isEpic = this.issueType === 'Epic';
  
  // Check if overdue
  if (this.dueDate && new Date() > this.dueDate && this.status !== 'Closed') {
    this.flags.isOverdue = true;
  } else {
    this.flags.isOverdue = false;
  }
  
  // Update remaining estimate if not set
  if (this.timeTracking.originalEstimate && !this.timeTracking.remainingEstimate) {
    this.timeTracking.remainingEstimate = this.timeTracking.originalEstimate;
  }
  
  next();
});

// Post-save middleware to update project statistics
issueSchema.post('save', async function() {
  try {
    const Project = mongoose.model('Project');
    const project = await Project.findById(this.project);
    if (project) {
      await project.updateStatistics();
    }
  } catch (error) {
    console.error('Error updating project statistics:', error);
  }
});

// Static method to generate issue key
issueSchema.statics.generateKey = async function(projectKey) {
  const lastIssue = await this.findOne({ 
    key: { $regex: `^${projectKey}-` } 
  }).sort({ key: -1 });
  
  let nextNumber = 1;
  if (lastIssue) {
    const lastNumber = parseInt(lastIssue.key.split('-')[1]);
    nextNumber = lastNumber + 1;
  }
  
  return `${projectKey}-${nextNumber}`;
};

// Instance method to add to history
issueSchema.methods.addToHistory = function(field, oldValue, newValue, changedBy, changedByModel = 'Admin') {
  this.history.push({
    field,
    oldValue: oldValue?.toString(),
    newValue: newValue?.toString(),
    changedBy,
    changedByModel,
    changedAt: new Date()
  });
};

// Instance method to log time
issueSchema.methods.logTime = function(timeSpent, remainingEstimate = null) {
  this.timeTracking.timeSpent += timeSpent;
  
  if (remainingEstimate !== null) {
    this.timeTracking.remainingEstimate = remainingEstimate;
  }
  
  this.addToHistory('Time Tracking', 
    `${this.timeTracking.timeSpent - timeSpent}s`, 
    `${this.timeTracking.timeSpent}s`
  );
};

// Instance method to assign issue
issueSchema.methods.assignTo = function(assignee, assigneeModel = 'Admin', assignedBy) {
  const oldAssignee = this.assignee;
  this.assignee = assignee;
  this.assigneeModel = assigneeModel;
  
  this.addToHistory('Assignee', oldAssignee, assignee, assignedBy);
};

// Instance method to change status
issueSchema.methods.changeStatus = function(newStatus, changedBy) {
  const oldStatus = this.status;
  this.status = newStatus;
  
  this.addToHistory('Status', oldStatus, newStatus, changedBy);
};

export default mongoose.model('Issue', issueSchema); 
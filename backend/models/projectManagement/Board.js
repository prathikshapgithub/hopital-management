import mongoose from "mongoose";

const boardSchema = new mongoose.Schema({
  // Basic Information
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  
  // Board Type
  type: {
    type: String,
    enum: ['Kanban', 'Scrum'],
    required: true
  },
  
  // Project Reference
  project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true
  },
  
  // Board Columns
  columns: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    status: {
      type: String,
      required: true
    },
    order: {
      type: Number,
      required: true
    },
    wipLimit: {
      type: Number,
      min: 0
    },
    color: {
      type: String,
      default: '#0052CC'
    },
    isDone: {
      type: Boolean,
      default: false
    }
  }],
  
  // Board Filters
  filters: [{
    filter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Filter'
    },
    order: {
      type: Number,
      default: 0
    }
  }],
  
  // Board Settings
  settings: {
    showSubTasks: {
      type: Boolean,
      default: true
    },
    showEpics: {
      type: Boolean,
      default: true
    },
    showStoryPoints: {
      type: Boolean,
      default: true
    },
    showTimeTracking: {
      type: Boolean,
      default: true
    },
    showAssignee: {
      type: Boolean,
      default: true
    },
    showPriority: {
      type: Boolean,
      default: true
    },
    showLabels: {
      type: Boolean,
      default: true
    },
    showComponents: {
      type: Boolean,
      default: false
    },
    showVersions: {
      type: Boolean,
      default: false
    },
    quickFilters: [{
      name: {
        type: String,
        required: true
      },
      jql: {
        type: String,
        required: true
      },
      color: {
        type: String,
        default: '#0052CC'
      }
    }],
    swimlanes: {
      type: {
        type: String,
        enum: ['None', 'Stories', 'Assignees', 'Epics', 'Custom'],
        default: 'None'
      },
      customField: {
        type: String
      }
    }
  },
  
  // Board Statistics
  statistics: {
    totalIssues: {
      type: Number,
      default: 0
    },
    issuesByColumn: {
      type: Map,
      of: Number,
      default: new Map()
    },
    averageCycleTime: {
      type: Number,
      default: 0
    },
    averageLeadTime: {
      type: Number,
      default: 0
    }
  },
  
  // Board Permissions
  permissions: {
    viewBoard: {
      type: [String],
      default: ['Admin', 'Developer', 'Tester', 'Viewer']
    },
    editBoard: {
      type: [String],
      default: ['Admin', 'Developer']
    },
    manageBoard: {
      type: [String],
      default: ['Admin']
    }
  },
  
  // Board Status
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Archived'],
    default: 'Active'
  },
  
  // Board Layout
  layout: {
    columnWidth: {
      type: Number,
      default: 300
    },
    cardHeight: {
      type: Number,
      default: 120
    },
    showColumnTotals: {
      type: Boolean,
      default: true
    },
    showColumnWip: {
      type: Boolean,
      default: true
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for board URL
boardSchema.virtual('boardUrl').get(function() {
  return `/boards/${this._id}`;
});

// Virtual for board type icon
boardSchema.virtual('typeIcon').get(function() {
  return this.type === 'Kanban' ? '📋' : '🏃';
});

// Indexes
boardSchema.index({ project: 1 });
boardSchema.index({ type: 1 });
boardSchema.index({ status: 1 });

// Pre-save middleware
boardSchema.pre('save', function(next) {
  // Set default columns based on board type
  if (this.isNew && this.columns.length === 0) {
    if (this.type === 'Kanban') {
      this.columns = [
        { name: 'To Do', status: 'To Do', order: 1, wipLimit: null },
        { name: 'In Progress', status: 'In Progress', order: 2, wipLimit: 5 },
        { name: 'Done', status: 'Resolved', order: 3, wipLimit: null, isDone: true }
      ];
    } else if (this.type === 'Scrum') {
      this.columns = [
        { name: 'To Do', status: 'To Do', order: 1, wipLimit: null },
        { name: 'In Progress', status: 'In Progress', order: 2, wipLimit: null },
        { name: 'In Review', status: 'In Review', order: 3, wipLimit: null },
        { name: 'Done', status: 'Resolved', order: 4, wipLimit: null, isDone: true }
      ];
    }
  }
  
  // Sort columns by order
  this.columns.sort((a, b) => a.order - b.order);
  
  next();
});

// Instance method to get issues for board
boardSchema.methods.getIssues = async function(filters = {}) {
  const Issue = mongoose.model('Issue');
  
  // Build query based on board filters
  let query = { project: this.project };
  
  // Apply board filters
  if (this.filters.length > 0) {
    const filterIds = this.filters.map(f => f.filter);
    // This would need to be implemented based on your Filter model
    // query = { ...query, ...filterQuery };
  }
  
  // Apply additional filters
  if (filters.assignee) query.assignee = filters.assignee;
  if (filters.reporter) query.reporter = filters.reporter;
  if (filters.priority) query.priority = filters.priority;
  if (filters.issueType) query.issueType = filters.issueType;
  if (filters.labels && filters.labels.length > 0) {
    query.labels = { $in: filters.labels };
  }
  
  const issues = await Issue.find(query)
    .populate('assignee', 'name email')
    .populate('reporter', 'name email')
    .populate('epic', 'key summary')
    .sort({ priority: -1, createdAt: 1 });
  
  return issues;
};

// Instance method to update board statistics
boardSchema.methods.updateStatistics = async function() {
  const Issue = mongoose.model('Issue');
  
  // Get all issues for this board
  const issues = await this.getIssues();
  
  // Calculate statistics
  this.statistics.totalIssues = issues.length;
  
  // Calculate issues by column
  const issuesByColumn = new Map();
  this.columns.forEach(column => {
    const columnIssues = issues.filter(issue => issue.status === column.status);
    issuesByColumn.set(column.name, columnIssues.length);
  });
  this.statistics.issuesByColumn = issuesByColumn;
  
  // Calculate average cycle time (time from In Progress to Done)
  const completedIssues = issues.filter(issue => 
    ['Resolved', 'Closed'].includes(issue.status)
  );
  
  if (completedIssues.length > 0) {
    const totalCycleTime = completedIssues.reduce((sum, issue) => {
      const inProgressDate = issue.history.find(h => h.field === 'Status' && h.newValue === 'In Progress')?.changedAt;
      const completedDate = issue.history.find(h => h.field === 'Status' && ['Resolved', 'Closed'].includes(h.newValue))?.changedAt;
      
      if (inProgressDate && completedDate) {
        return sum + (completedDate - inProgressDate);
      }
      return sum;
    }, 0);
    
    this.statistics.averageCycleTime = Math.round(totalCycleTime / completedIssues.length / (1000 * 60 * 60 * 24)); // in days
  }
  
  await this.save();
};

// Instance method to add column
boardSchema.methods.addColumn = function(name, status, order = null) {
  if (!order) {
    order = Math.max(...this.columns.map(c => c.order), 0) + 1;
  }
  
  this.columns.push({
    name,
    status,
    order,
    wipLimit: null,
    color: '#0052CC',
    isDone: false
  });
  
  // Reorder columns
  this.columns.sort((a, b) => a.order - b.order);
};

// Instance method to remove column
boardSchema.methods.removeColumn = function(columnName) {
  this.columns = this.columns.filter(c => c.name !== columnName);
};

// Instance method to reorder columns
boardSchema.methods.reorderColumns = function(columnOrders) {
  columnOrders.forEach(({ columnName, newOrder }) => {
    const column = this.columns.find(c => c.name === columnName);
    if (column) {
      column.order = newOrder;
    }
  });
  
  this.columns.sort((a, b) => a.order - b.order);
};

// Static method to get boards by project
boardSchema.statics.getByProject = function(projectId) {
  return this.find({ project: projectId, status: 'Active' })
    .populate('project', 'key name')
    .sort({ createdAt: -1 });
};

// Static method to get default board for project
boardSchema.statics.getDefaultBoard = function(projectId) {
  return this.findOne({ 
    project: projectId, 
    status: 'Active',
    type: 'Kanban' // Default to Kanban
  }).populate('project', 'key name');
};

export default mongoose.model('Board', boardSchema); 
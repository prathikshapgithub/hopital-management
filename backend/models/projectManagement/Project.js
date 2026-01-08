import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  // Basic Information
  key: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    maxlength: 10
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  url: {
    type: String,
    trim: true
  },
  
  // Project Type
  projectType: {
    type: String,
    enum: ['Software', 'Business', 'Service Desk', 'Marketing', 'Other'],
    default: 'Software'
  },
  
  // Project Category
  category: {
    type: String,
    trim: true
  },
  
  // Project Lead
  lead: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    required: true
  },
  
  // Team Members
  members: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: 'members.userModel'
    },
    userModel: {
      type: String,
      enum: ['Student', 'Admin', 'CollegeFaculty'],
      default: 'Admin'
    },
    role: {
      type: String,
      enum: ['Admin', 'Developer', 'Tester', 'Viewer'],
      default: 'Developer'
    },
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Project Settings
  settings: {
    // Issue Types enabled for this project
    issueTypes: {
      type: [String],
      enum: ['Story', 'Task', 'Bug', 'Epic', 'Sub-task'],
      default: ['Story', 'Task', 'Bug']
    },
    
    // Workflow
    workflow: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Workflow'
    },
    
    // Permissions
    permissions: {
      createIssues: {
        type: [String],
        default: ['Admin', 'Developer']
      },
      editIssues: {
        type: [String],
        default: ['Admin', 'Developer']
      },
      deleteIssues: {
        type: [String],
        default: ['Admin']
      },
      assignIssues: {
        type: [String],
        default: ['Admin', 'Developer']
      }
    },
    
    // Notifications
    notifications: {
      emailNotifications: {
        type: Boolean,
        default: true
      },
      issueCreated: {
        type: Boolean,
        default: true
      },
      issueUpdated: {
        type: Boolean,
        default: true
      },
      issueAssigned: {
        type: Boolean,
        default: true
      }
    }
  },
  
  // Project Statistics
  statistics: {
    totalIssues: {
      type: Number,
      default: 0
    },
    openIssues: {
      type: Number,
      default: 0
    },
    resolvedIssues: {
      type: Number,
      default: 0
    },
    closedIssues: {
      type: Number,
      default: 0
    },
    totalStoryPoints: {
      type: Number,
      default: 0
    },
    completedStoryPoints: {
      type: Number,
      default: 0
    }
  },
  
  // Project Status
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Archived'],
    default: 'Active'
  },
  
  // Timestamps
  startDate: {
    type: Date
  },
  endDate: {
    type: Date
  },
  
  // Additional Information
  avatar: {
    type: String
  },
  tags: [{
    type: String,
    trim: true
  }],
  
  // Integration Settings
  integrations: {
    git: {
      enabled: {
        type: Boolean,
        default: false
      },
      repository: {
        type: String
      },
      branch: {
        type: String,
        default: 'main'
      }
    },
    slack: {
      enabled: {
        type: Boolean,
        default: false
      },
      channel: {
        type: String
      },
      webhook: {
        type: String
      }
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for project URL
projectSchema.virtual('projectUrl').get(function() {
  return `/projects/${this.key}`;
});

// Virtual for project avatar URL
projectSchema.virtual('avatarUrl').get(function() {
  if (this.avatar) {
    return this.avatar;
  }
  // Generate default avatar based on project key
  return `https://ui-avatars.com/api/?name=${this.key}&background=random&color=fff&size=128`;
});

// Indexes
projectSchema.index({ key: 1 });
projectSchema.index({ status: 1 });
projectSchema.index({ lead: 1 });
projectSchema.index({ 'members.user': 1 });

// Pre-save middleware to update statistics
projectSchema.pre('save', function(next) {
  // Update statistics if this is a new project
  if (this.isNew) {
    this.statistics = {
      totalIssues: 0,
      openIssues: 0,
      resolvedIssues: 0,
      closedIssues: 0,
      totalStoryPoints: 0,
      completedStoryPoints: 0
    };
  }
  next();
});

// Static method to generate project key
projectSchema.statics.generateKey = async function(name) {
  const baseKey = name
    .replace(/[^a-zA-Z0-9]/g, '')
    .substring(0, 3)
    .toUpperCase();
  
  let key = baseKey;
  let counter = 1;
  
  while (await this.findOne({ key })) {
    key = `${baseKey}${counter}`;
    counter++;
  }
  
  return key;
};

// Instance method to update statistics
projectSchema.methods.updateStatistics = async function() {
  const Issue = mongoose.model('Issue');
  
  const stats = await Issue.aggregate([
    { $match: { project: this._id } },
    {
      $group: {
        _id: null,
        totalIssues: { $sum: 1 },
        openIssues: {
          $sum: {
            $cond: [
              { $in: ['$status', ['To Do', 'In Progress', 'In Review']] },
              1,
              0
            ]
          }
        },
        resolvedIssues: {
          $sum: {
            $cond: [{ $eq: ['$status', 'Resolved'] }, 1, 0]
          }
        },
        closedIssues: {
          $sum: {
            $cond: [{ $eq: ['$status', 'Closed'] }, 1, 0]
          }
        },
        totalStoryPoints: { $sum: '$storyPoints' },
        completedStoryPoints: {
          $sum: {
            $cond: [
              { $in: ['$status', ['Resolved', 'Closed']] },
              '$storyPoints',
              0
            ]
          }
        }
      }
    }
  ]);
  
  if (stats.length > 0) {
    this.statistics = stats[0];
    await this.save();
  }
};

export default mongoose.model('Project', projectSchema); 
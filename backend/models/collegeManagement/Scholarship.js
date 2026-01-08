import mongoose from "mongoose";

const scholarshipSchema = new mongoose.Schema({
  // Basic Information
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true, uppercase: true },
  description: { type: String },
  
  // Financial Information
  amount: { type: Number, required: true },
  type: { 
    type: String, 
    enum: ['Merit-Based', 'Need-Based', 'Sports', 'Academic Excellence', 'Minority', 'International', 'Research', 'Leadership', 'Arts', 'Other'],
    required: true 
  },
  duration: { 
    type: String, 
    enum: ['One-Time', 'Annual', 'Semester', 'Monthly'],
    default: 'Annual'
  },
  maxRecipients: { type: Number },
  totalBudget: { type: Number },
  
  // Eligibility Criteria
  eligibilityCriteria: {
    minimumGPA: { type: Number, min: 0, max: 4 },
    minimumPercentage: { type: Number, min: 0, max: 100 },
    familyIncomeLimit: { type: Number },
    academicYear: [{ type: String }], // ['1st Year', '2nd Year', etc.]
    departments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'CollegeDepartment' }],
    gender: { type: String, enum: ['Male', 'Female', 'Any'] },
    nationality: [{ type: String }],
    requiredDocuments: [{ type: String }], // ['Income Certificate', 'Caste Certificate', etc.]
    specialRequirements: { type: String }
  },
  
  // Application Process
  applicationDeadline: { type: Date },
  applicationStartDate: { type: Date },
  isActive: { type: Boolean, default: true },
  requiresInterview: { type: Boolean, default: false },
  requiresEssay: { type: Boolean, default: false },
  essayTopic: { type: String },
  
  // Status and Tracking
  status: { 
    type: String, 
    enum: ['Active', 'Inactive', 'Closed', 'Under Review'],
    default: 'Active'
  },
  
  // Recipients
  recipients: [{
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'Enrollment', required: true },
    awardedDate: { type: Date, default: Date.now },
    amount: { type: Number, required: true },
    academicYear: { type: String, required: true },
    status: { 
      type: String, 
      enum: ['Awarded', 'Disbursed', 'Suspended', 'Terminated'],
      default: 'Awarded'
    },
    renewalDate: { type: Date },
    renewalStatus: { 
      type: String, 
      enum: ['Pending', 'Approved', 'Rejected', 'Not Applicable'],
      default: 'Not Applicable'
    },
    notes: { type: String }
  }],
  
  // Applications
  applications: [{
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'Enrollment', required: true },
    appliedDate: { type: Date, default: Date.now },
    status: { 
      type: String, 
      enum: ['Pending', 'Under Review', 'Shortlisted', 'Approved', 'Rejected', 'Waitlisted'],
      default: 'Pending'
    },
    documents: [{
      name: { type: String },
      url: { type: String },
      uploadedDate: { type: Date, default: Date.now }
    }],
    essay: { type: String },
    interviewScore: { type: Number, min: 0, max: 100 },
    reviewerNotes: { type: String },
    reviewedBy: { type: String },
    reviewedDate: { type: Date }
  }],
  
  // Created and Updated Info
  createdBy: { type: String },
  updatedBy: { type: String }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for total distributed amount
scholarshipSchema.virtual('totalDistributed').get(function() {
  return this.recipients.reduce((total, recipient) => {
    return total + (recipient.amount || 0);
  }, 0);
});

// Virtual for recipient count
scholarshipSchema.virtual('recipientCount').get(function() {
  return this.recipients.length;
});

// Virtual for application count
scholarshipSchema.virtual('applicationCount').get(function() {
  return this.applications.length;
});

// Virtual for pending applications
scholarshipSchema.virtual('pendingApplications').get(function() {
  return this.applications.filter(app => app.status === 'Pending').length;
});

// Pre-save middleware to generate code if not provided
scholarshipSchema.pre('save', function(next) {
  if (!this.code) {
    this.code = 'SCH' + Date.now().toString().slice(-6);
  }
  next();
});

export default mongoose.model("Scholarship", scholarshipSchema);
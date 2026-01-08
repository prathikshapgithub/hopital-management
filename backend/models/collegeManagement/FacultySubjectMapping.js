import mongoose from "mongoose";

const facultySubjectMappingSchema = new mongoose.Schema({
  // Faculty Information
  faculty: { type: mongoose.Schema.Types.ObjectId, ref: 'CollegeFaculty', required: true },
  
  // Subject Information
  subject: { type: String, required: true },
  subjectCode: { type: String, required: true },
  
  // Academic Context
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'CollegeDepartment', required: true },
  course: { type: String, required: true }, // B.Tech, M.Tech, etc.
  academicYear: { type: String, required: true }, // 1st Year, 2nd Year, etc.
  semester: { type: String, required: true }, // 1st Semester, 2nd Semester, etc.
  
  // Teaching Role and Responsibilities
  role: { 
    type: String, 
    enum: ['Primary Instructor', 'Co-Instructor', 'Guest Lecturer', 'Lab Instructor', 'Tutorial Instructor', 'Project Guide', 'Mentor'],
    default: 'Primary Instructor'
  },
  
  // Workload and Teaching Hours
  teachingHours: { type: Number, required: true }, // Hours per week
  lectureHours: { type: Number, default: 0 },
  tutorialHours: { type: Number, default: 0 },
  practicalHours: { type: Number, default: 0 },
  labHours: { type: Number, default: 0 },
  
  // Expertise and Qualifications
  expertiseLevel: { 
    type: String, 
    enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
    default: 'Intermediate'
  },
  yearsOfExperience: { type: Number, default: 0 },
  certifications: [{ type: String }], // Relevant certifications
  
  // Teaching Preferences
  preferredTeachingMode: { 
    type: String, 
    enum: ['Offline', 'Online', 'Hybrid', 'No Preference'],
    default: 'No Preference'
  },
  preferredTimeSlots: [{
    day: { type: String, enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] },
    startTime: { type: String },
    endTime: { type: String }
  }],
  preferredRoomTypes: [{ 
    type: String, 
    enum: ['Lecture Room', 'Laboratory', 'Computer Lab', 'Seminar Hall', 'Conference Room', 'Auditorium', 'Tutorial Room', 'Project Room']
  }],
  
  // Availability and Constraints
  availability: {
    monday: { isAvailable: { type: Boolean, default: true }, maxHours: { type: Number, default: 8 } },
    tuesday: { isAvailable: { type: Boolean, default: true }, maxHours: { type: Number, default: 8 } },
    wednesday: { isAvailable: { type: Boolean, default: true }, maxHours: { type: Number, default: 8 } },
    thursday: { isAvailable: { type: Boolean, default: true }, maxHours: { type: Number, default: 8 } },
    friday: { isAvailable: { type: Boolean, default: true }, maxHours: { type: Number, default: 8 } },
    saturday: { isAvailable: { type: Boolean, default: true }, maxHours: { type: Number, default: 4 } },
    sunday: { isAvailable: { type: Boolean, default: false }, maxHours: { type: Number, default: 0 } }
  },
  
  // Academic Session
  academicSession: { type: String, required: true }, // 2023-24, 2024-25, etc.
  term: { 
    type: String, 
    enum: ['First Term', 'Second Term', 'Summer Term', 'Full Year'],
    default: 'First Term'
  },
  
  // Performance and Evaluation
  studentFeedback: {
    averageRating: { type: Number, min: 0, max: 5, default: 0 },
    totalResponses: { type: Number, default: 0 },
    lastUpdated: { type: Date }
  },
  
  // Additional Responsibilities
  additionalResponsibilities: [{
    type: { type: String, enum: ['Course Coordinator', 'Exam Coordinator', 'Placement Coordinator', 'Research Guide', 'Mentor', 'Other'] },
    description: { type: String },
    hoursPerWeek: { type: Number, default: 0 }
  }],
  
  // Status and Tracking
  status: { 
    type: String, 
    enum: ['Active', 'Inactive', 'On Leave', 'Completed'],
    default: 'Active'
  },
  isPrimary: { type: Boolean, default: true }, // Primary faculty for this subject
  
  // Schedule and Timeline
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  
  // Notes and Comments
  notes: { type: String },
  specialInstructions: { type: String },
  
  // Created and Updated Info
  createdBy: { type: String },
  updatedBy: { type: String }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for total workload
facultySubjectMappingSchema.virtual('totalWorkload').get(function() {
  return this.teachingHours + this.additionalResponsibilities.reduce((total, resp) => total + resp.hoursPerWeek, 0);
});

// Virtual for subject identifier
facultySubjectMappingSchema.virtual('subjectIdentifier').get(function() {
  return `${this.subject} (${this.subjectCode})`;
});

// Virtual for class identifier
facultySubjectMappingSchema.virtual('classIdentifier').get(function() {
  return `${this.course} ${this.academicYear} ${this.semester}`;
});

// Virtual for availability status
facultySubjectMappingSchema.virtual('availabilityStatus').get(function() {
  if (this.status !== 'Active') return this.status;
  return 'Available';
});

// Pre-save middleware
facultySubjectMappingSchema.pre('save', function(next) {
  // Calculate total teaching hours if not provided
  if (!this.teachingHours) {
    this.teachingHours = this.lectureHours + this.tutorialHours + this.practicalHours + this.labHours;
  }
  
  // Set default availability if not provided
  if (!this.availability) {
    this.availability = {
      monday: { isAvailable: true, maxHours: 8 },
      tuesday: { isAvailable: true, maxHours: 8 },
      wednesday: { isAvailable: true, maxHours: 8 },
      thursday: { isAvailable: true, maxHours: 8 },
      friday: { isAvailable: true, maxHours: 8 },
      saturday: { isAvailable: true, maxHours: 4 },
      sunday: { isAvailable: false, maxHours: 0 }
    };
  }
  
  next();
});

// Index for efficient queries
facultySubjectMappingSchema.index({ faculty: 1, academicSession: 1 });
facultySubjectMappingSchema.index({ department: 1, subject: 1 });
facultySubjectMappingSchema.index({ status: 1, isPrimary: 1 });

export default mongoose.model("FacultySubjectMapping", facultySubjectMappingSchema);
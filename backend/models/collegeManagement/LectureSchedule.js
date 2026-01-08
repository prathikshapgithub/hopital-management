import mongoose from "mongoose";

const lectureScheduleSchema = new mongoose.Schema({
  // Basic Information
  title: { type: String, required: true },
  subject: { type: String, required: true },
  subjectCode: { type: String, required: true },
  
  // Academic Integration
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'CollegeDepartment', required: true },
  course: { type: String, required: true }, // B.Tech, M.Tech, etc.
  academicYear: { type: String, required: true }, // 1st Year, 2nd Year, etc.
  semester: { type: String, required: true }, // 1st Semester, 2nd Semester, etc.
  section: { type: String, required: true }, // A, B, C, etc.
  
  // Faculty Information
  faculty: { type: mongoose.Schema.Types.ObjectId, ref: 'CollegeFaculty', required: true },
  coFaculty: [{ type: mongoose.Schema.Types.ObjectId, ref: 'CollegeFaculty' }], // For team teaching
  
  // Room Information
  room: { type: mongoose.Schema.Types.ObjectId, ref: 'RoomAllocation', required: true },
  alternateRoom: { type: mongoose.Schema.Types.ObjectId, ref: 'RoomAllocation' }, // Backup room
  
  // Scheduling Information
  day: { 
    type: String, 
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    required: true 
  },
  startTime: { type: String, required: true }, // Format: "09:00"
  endTime: { type: String, required: true }, // Format: "10:00"
  duration: { type: Number, required: true }, // Duration in minutes
  
  // Academic Period
  period: { type: String, required: true }, // 1st Period, 2nd Period, etc.
  weekType: { 
    type: String, 
    enum: ['All Weeks', 'Odd Weeks', 'Even Weeks', 'Specific Weeks'],
    default: 'All Weeks'
  },
  specificWeeks: [{ type: Number }], // Week numbers for specific weeks
  
  // Class Type and Mode
  classType: { 
    type: String, 
    enum: ['Lecture', 'Tutorial', 'Practical', 'Lab', 'Seminar', 'Project', 'Exam', 'Other'],
    default: 'Lecture'
  },
  mode: { 
    type: String, 
    enum: ['Offline', 'Online', 'Hybrid'],
    default: 'Offline'
  },
  
  // Student Information
  totalStudents: { type: Number, required: true },
  maxStudents: { type: Number, required: true },
  
  // Academic Calendar Integration
  academicSession: { type: String, required: true }, // 2023-24, 2024-25, etc.
  term: { 
    type: String, 
    enum: ['First Term', 'Second Term', 'Summer Term', 'Full Year'],
    default: 'First Term'
  },
  
  // Schedule Validity
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  isActive: { type: Boolean, default: true },
  
  // Additional Information
  description: { type: String },
  objectives: [{ type: String }], // Learning objectives
  topics: [{ type: String }], // Topics to be covered
  materials: [{ type: String }], // Required materials
  
  // Special Requirements
  specialRequirements: { type: String }, // Special equipment, software, etc.
  notes: { type: String }, // Additional notes
  
  // Status and Tracking
  status: { 
    type: String, 
    enum: ['Scheduled', 'In Progress', 'Completed', 'Cancelled', 'Postponed'],
    default: 'Scheduled'
  },
  
  // Attendance and Performance
  attendanceRequired: { type: Boolean, default: true },
  isGraded: { type: Boolean, default: false },
  
  // Created and Updated Info
  createdBy: { type: String },
  updatedBy: { type: String },
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for time slot
lectureScheduleSchema.virtual('timeSlot').get(function() {
  return `${this.startTime} - ${this.endTime}`;
});

// Virtual for full class identifier
lectureScheduleSchema.virtual('classIdentifier').get(function() {
  return `${this.course} ${this.academicYear} ${this.semester} ${this.section}`;
});

// Virtual for faculty workload (in hours per week)
lectureScheduleSchema.virtual('weeklyHours').get(function() {
  return this.duration / 60; // Convert minutes to hours
});

// Pre-save middleware to calculate duration
lectureScheduleSchema.pre('save', function(next) {
  if (this.startTime && this.endTime) {
    const start = new Date(`2000-01-01T${this.startTime}:00`);
    const end = new Date(`2000-01-01T${this.endTime}:00`);
    this.duration = Math.round((end - start) / (1000 * 60)); // Duration in minutes
  }
  
  // Auto-generate title if not provided
  if (!this.title) {
    this.title = `${this.subject} - ${this.classType}`;
  }
  
  this.updatedAt = new Date();
  next();
});

// Index for efficient queries
lectureScheduleSchema.index({ department: 1, day: 1, startTime: 1 });
lectureScheduleSchema.index({ faculty: 1, day: 1, startTime: 1 });
lectureScheduleSchema.index({ room: 1, day: 1, startTime: 1 });
lectureScheduleSchema.index({ academicSession: 1, term: 1 });

export default mongoose.model("LectureSchedule", lectureScheduleSchema);